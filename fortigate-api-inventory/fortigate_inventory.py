#!/usr/bin/env python3
"""
FortiGate Asset Inventory Script
Retrieves hostname, IP address, and MAC address information from FortiGate firewall via REST API v2.
"""

import requests
import json
import sys
import os
import urllib3
from typing import Dict, List, Optional
from datetime import datetime

# Disable SSL warnings for self-signed certificates (common in local deployments)
urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)


class FortiGateAPI:
    """FortiGate REST API v2 client for asset inventory retrieval."""

    def __init__(self, host: str, api_token: str, verify_ssl: bool = False):
        """
        Initialize FortiGate API client.

        Args:
            host: FortiGate hostname or IP address (e.g., 192.168.1.1)
            api_token: API access token
            verify_ssl: Whether to verify SSL certificates (default: False for self-signed certs)
        """
        self.host = host.rstrip('/')
        self.api_token = api_token
        self.verify_ssl = verify_ssl
        self.base_url = f"https://{self.host}/api/v2"

        # Set up session for connection reuse
        self.session = requests.Session()
        self.session.verify = self.verify_ssl
        self.session.headers.update({
            'Accept': 'application/json'
        })

    def _make_request(self, endpoint: str, method: str = 'GET', params: Optional[Dict] = None) -> Dict:
        """
        Make an API request to FortiGate.

        Args:
            endpoint: API endpoint path (e.g., '/monitor/user/device/query')
            method: HTTP method (default: GET)
            params: Optional query parameters

        Returns:
            JSON response as dictionary

        Raises:
            requests.exceptions.RequestException: On API request failure
        """
        url = f"{self.base_url}{endpoint}"

        # Add access token to parameters
        if params is None:
            params = {}
        params['access_token'] = self.api_token

        try:
            response = self.session.request(method, url, params=params, timeout=30)
            response.raise_for_status()
            return response.json()
        except requests.exceptions.RequestException as e:
            print(f"Error making request to {url}: {e}", file=sys.stderr)
            if hasattr(e, 'response') and e.response is not None:
                try:
                    error_detail = e.response.json()
                    print(f"API Error Response: {json.dumps(error_detail, indent=2)}", file=sys.stderr)
                except:
                    print(f"Response Text: {e.response.text}", file=sys.stderr)
            raise

    def get_device_inventory(self) -> List[Dict]:
        """
        Retrieve device inventory from FortiGate.

        Returns:
            List of devices with their details
        """
        try:
            response = self._make_request('/monitor/user/device/query')
            return response.get('results', [])
        except Exception as e:
            print(f"Error retrieving device inventory: {e}", file=sys.stderr)
            return []

    def get_arp_table(self) -> List[Dict]:
        """
        Retrieve ARP table from FortiGate.

        Returns:
            List of ARP entries
        """
        try:
            response = self._make_request('/monitor/system/arp')
            return response.get('results', [])
        except Exception as e:
            print(f"Error retrieving ARP table: {e}", file=sys.stderr)
            return []

    def get_dhcp_leases(self) -> List[Dict]:
        """
        Retrieve DHCP lease information from FortiGate.

        Returns:
            List of DHCP leases
        """
        try:
            response = self._make_request('/monitor/system/dhcp')
            return response.get('results', [])
        except Exception as e:
            print(f"Error retrieving DHCP leases: {e}", file=sys.stderr)
            return []

    def get_interfaces(self) -> List[Dict]:
        """
        Retrieve network interface information from FortiGate.

        Returns:
            List of network interfaces
        """
        try:
            response = self._make_request('/monitor/system/interface')
            return response.get('results', [])
        except Exception as e:
            print(f"Error retrieving interfaces: {e}", file=sys.stderr)
            return []


def extract_asset_info(devices: List[Dict], arp_table: List[Dict], dhcp_leases: List[Dict]) -> List[Dict]:
    """
    Extract and consolidate asset information from multiple sources.

    Args:
        devices: Device inventory data
        arp_table: ARP table entries
        dhcp_leases: DHCP lease information

    Returns:
        Consolidated list of assets with hostname, IP, and MAC
    """
    assets = {}

    # Process device inventory
    for device in devices:
        mac = device.get('mac', '').upper()
        if mac:
            assets[mac] = {
                'mac': mac,
                'hostname': device.get('hostname', device.get('host', 'N/A')),
                'ip': device.get('ip', 'N/A'),
                'os': device.get('os', 'N/A'),
                'user': device.get('user', 'N/A'),
                'last_seen': device.get('last_seen', 'N/A'),
                'source': 'device_inventory'
            }

    # Process ARP table
    for entry in arp_table:
        mac = entry.get('mac', '').upper()
        ip = entry.get('ip', 'N/A')
        if mac:
            if mac in assets:
                # Update existing entry with ARP info
                if assets[mac]['ip'] == 'N/A':
                    assets[mac]['ip'] = ip
            else:
                # Create new entry from ARP
                assets[mac] = {
                    'mac': mac,
                    'hostname': 'N/A',
                    'ip': ip,
                    'os': 'N/A',
                    'user': 'N/A',
                    'last_seen': 'N/A',
                    'source': 'arp_table'
                }

    # Process DHCP leases
    for lease in dhcp_leases:
        mac = lease.get('mac', '').upper()
        hostname = lease.get('hostname', 'N/A')
        ip = lease.get('ip', 'N/A')
        if mac:
            if mac in assets:
                # Update existing entry with DHCP info
                if assets[mac]['hostname'] == 'N/A' and hostname != 'N/A':
                    assets[mac]['hostname'] = hostname
                if assets[mac]['ip'] == 'N/A':
                    assets[mac]['ip'] = ip
            else:
                # Create new entry from DHCP
                assets[mac] = {
                    'mac': mac,
                    'hostname': hostname,
                    'ip': ip,
                    'os': 'N/A',
                    'user': 'N/A',
                    'last_seen': 'N/A',
                    'source': 'dhcp_lease'
                }

    return list(assets.values())


def print_assets_table(assets: List[Dict]):
    """Print assets in a formatted table."""
    if not assets:
        print("No assets found.")
        return

    # Calculate column widths
    max_hostname = max(len(str(a.get('hostname', ''))) for a in assets)
    max_hostname = max(max_hostname, len('Hostname'))
    max_ip = max(len(str(a.get('ip', ''))) for a in assets)
    max_ip = max(max_ip, len('IP Address'))

    # Print header
    print("\n" + "="*80)
    print(f"{'Hostname':<{max_hostname}} | {'IP Address':<{max_ip}} | {'MAC Address':<17} | {'Source':<15}")
    print("="*80)

    # Print assets
    for asset in sorted(assets, key=lambda x: (x.get('ip', ''), x.get('mac', ''))):
        hostname = asset.get('hostname', 'N/A')
        ip = asset.get('ip', 'N/A')
        mac = asset.get('mac', 'N/A')
        source = asset.get('source', 'N/A')
        print(f"{hostname:<{max_hostname}} | {ip:<{max_ip}} | {mac:<17} | {source:<15}")

    print("="*80)
    print(f"Total assets: {len(assets)}\n")


def save_to_json(assets: List[Dict], filename: str):
    """Save assets to JSON file."""
    output = {
        'timestamp': datetime.utcnow().isoformat() + 'Z',
        'total_assets': len(assets),
        'assets': assets
    }

    with open(filename, 'w') as f:
        json.dump(output, f, indent=2)

    print(f"Asset inventory saved to: {filename}")


def main():
    """Main execution function."""
    # Configuration from environment variables or defaults
    FORTIGATE_HOST = os.getenv('FORTIGATE_HOST', '')
    FORTIGATE_TOKEN = os.getenv('FORTIGATE_TOKEN', '')
    VERIFY_SSL = os.getenv('VERIFY_SSL', 'false').lower() == 'true'
    OUTPUT_FILE = os.getenv('OUTPUT_FILE', 'fortigate_inventory.json')

    # Validate configuration
    if not FORTIGATE_HOST:
        print("Error: FORTIGATE_HOST environment variable not set", file=sys.stderr)
        print("Usage: export FORTIGATE_HOST=192.168.1.99", file=sys.stderr)
        print("       export FORTIGATE_TOKEN=your_api_token_here", file=sys.stderr)
        print("       python3 fortigate_inventory.py", file=sys.stderr)
        sys.exit(1)

    if not FORTIGATE_TOKEN:
        print("Error: FORTIGATE_TOKEN environment variable not set", file=sys.stderr)
        print("Usage: export FORTIGATE_TOKEN=your_api_token_here", file=sys.stderr)
        sys.exit(1)

    print(f"Connecting to FortiGate at: {FORTIGATE_HOST}")
    print(f"SSL Verification: {VERIFY_SSL}")
    print("-" * 80)

    # Initialize API client
    api = FortiGateAPI(FORTIGATE_HOST, FORTIGATE_TOKEN, VERIFY_SSL)

    # Retrieve inventory data from multiple sources
    print("Retrieving device inventory...")
    devices = api.get_device_inventory()
    print(f"  - Found {len(devices)} devices in inventory")

    print("Retrieving ARP table...")
    arp_table = api.get_arp_table()
    print(f"  - Found {len(arp_table)} ARP entries")

    print("Retrieving DHCP leases...")
    dhcp_leases = api.get_dhcp_leases()
    print(f"  - Found {len(dhcp_leases)} DHCP leases")

    # Extract and consolidate asset information
    print("\nConsolidating asset information...")
    assets = extract_asset_info(devices, arp_table, dhcp_leases)

    # Display results
    print_assets_table(assets)

    # Save to JSON file
    save_to_json(assets, OUTPUT_FILE)

    # Print sample detailed info if available
    if assets:
        print("\nSample detailed asset information:")
        print(json.dumps(assets[0], indent=2))


if __name__ == '__main__':
    try:
        main()
    except KeyboardInterrupt:
        print("\n\nScript interrupted by user.", file=sys.stderr)
        sys.exit(1)
    except Exception as e:
        print(f"\n\nUnexpected error: {e}", file=sys.stderr)
        import traceback
        traceback.print_exc()
        sys.exit(1)
