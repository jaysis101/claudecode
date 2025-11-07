#!/usr/bin/env python3
"""
Simple FortiGate API connection test script.
Use this to verify your API token and network connectivity before running the full inventory script.
"""

import requests
import json
import sys
import os
import urllib3

# Disable SSL warnings for self-signed certificates
urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)


def test_connection(host, token, verify_ssl=False):
    """
    Test connection to FortiGate API.

    Args:
        host: FortiGate hostname or IP
        token: API access token
        verify_ssl: Whether to verify SSL certificates

    Returns:
        True if connection successful, False otherwise
    """
    url = f"https://{host}/api/v2/monitor/system/status"
    params = {'access_token': token}

    print(f"Testing connection to: {host}")
    print(f"SSL Verification: {verify_ssl}")
    print("-" * 60)

    try:
        print("Sending test request to /api/v2/monitor/system/status...")
        response = requests.get(url, params=params, verify=verify_ssl, timeout=10)

        print(f"Response Status Code: {response.status_code}")

        if response.status_code == 200:
            print("✓ Connection successful!")
            print("\nFortiGate System Information:")
            print("-" * 60)

            data = response.json()
            results = data.get('results', {})

            # Display key system information
            info_fields = [
                ('Hostname', 'hostname'),
                ('Version', 'version'),
                ('Serial Number', 'serial'),
                ('System Time', 'sys_time'),
                ('Model', 'model'),
            ]

            for label, field in info_fields:
                value = results.get(field, 'N/A')
                print(f"{label:20}: {value}")

            print("-" * 60)
            print("\n✓ API token is valid and working!")
            print("✓ You can now run fortigate_inventory.py")
            return True

        elif response.status_code == 401:
            print("✗ Authentication failed (401 Unauthorized)")
            print("\nPossible issues:")
            print("  - API token is invalid or expired")
            print("  - API admin account is disabled")
            print("\nSolutions:")
            print("  1. Verify your FORTIGATE_TOKEN is correct")
            print("  2. Check if the API admin account is enabled in FortiGate")
            print("  3. Try regenerating the API token")
            return False

        elif response.status_code == 403:
            print("✗ Access forbidden (403 Forbidden)")
            print("\nPossible issues:")
            print("  - Your IP is not in the trusted hosts list")
            print("  - Administrator profile lacks necessary permissions")
            print("\nSolutions:")
            print("  1. Add your IP to trusted hosts in FortiGate")
            print("  2. Verify administrator profile has read permissions")
            return False

        else:
            print(f"✗ Unexpected response code: {response.status_code}")
            print(f"\nResponse: {response.text}")
            return False

    except requests.exceptions.SSLError as e:
        print("✗ SSL Certificate Error")
        print(f"\nError: {e}")
        print("\nSolutions:")
        print("  1. Set VERIFY_SSL=false for self-signed certificates")
        print("  2. Or install FortiGate CA certificate in your system")
        return False

    except requests.exceptions.ConnectionError as e:
        print("✗ Connection Error")
        print(f"\nError: {e}")
        print("\nPossible issues:")
        print("  - FortiGate IP address is incorrect")
        print("  - Network connectivity issues")
        print("  - HTTPS admin access not enabled on FortiGate interface")
        print("\nSolutions:")
        print("  1. Verify FortiGate IP: ping " + host)
        print("  2. Try accessing FortiGate web UI: https://" + host)
        print("  3. Check firewall rules allow access to management interface")
        return False

    except requests.exceptions.Timeout:
        print("✗ Connection Timeout")
        print("\nPossible issues:")
        print("  - FortiGate is not responding")
        print("  - Network latency is too high")
        print("\nSolutions:")
        print("  1. Verify FortiGate is online and accessible")
        print("  2. Check network connectivity")
        return False

    except Exception as e:
        print(f"✗ Unexpected error: {e}")
        import traceback
        traceback.print_exc()
        return False


def main():
    """Main execution function."""
    print("=" * 60)
    print("FortiGate API Connection Test")
    print("=" * 60)
    print()

    # Get configuration from environment variables
    host = os.getenv('FORTIGATE_HOST', '')
    token = os.getenv('FORTIGATE_TOKEN', '')
    verify_ssl = os.getenv('VERIFY_SSL', 'false').lower() == 'true'

    # Validate configuration
    if not host:
        print("✗ Error: FORTIGATE_HOST environment variable not set")
        print("\nUsage:")
        print("  export FORTIGATE_HOST=192.168.1.99")
        print("  export FORTIGATE_TOKEN=your_api_token_here")
        print("  python3 test_connection.py")
        sys.exit(1)

    if not token:
        print("✗ Error: FORTIGATE_TOKEN environment variable not set")
        print("\nUsage:")
        print("  export FORTIGATE_TOKEN=your_api_token_here")
        sys.exit(1)

    # Test connection
    success = test_connection(host, token, verify_ssl)

    print()
    if success:
        sys.exit(0)
    else:
        print("Connection test failed. Please resolve the issues above.")
        sys.exit(1)


if __name__ == '__main__':
    try:
        main()
    except KeyboardInterrupt:
        print("\n\n✗ Test interrupted by user")
        sys.exit(1)
