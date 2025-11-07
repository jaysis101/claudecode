# FortiGate Asset Inventory Script

A Python script to retrieve asset inventory information (hostname, IP address, MAC address) from a FortiGate firewall using the REST API v2.

## Features

- **Token-based authentication** for secure API access
- **Multiple data sources**: Combines data from device inventory, ARP table, and DHCP leases
- **Comprehensive output**: Displays hostname, IP address, MAC address, OS, user, and source
- **JSON export**: Saves inventory to a timestamped JSON file
- **Table view**: Formatted console output for easy reading
- **SSL flexibility**: Works with self-signed certificates (common in local deployments)
- **Error handling**: Robust error handling with detailed error messages

## Prerequisites

- Python 3.6 or higher
- Network access to FortiGate firewall
- FortiGate REST API admin account with appropriate permissions

## Installation

1. Navigate to this directory:
```bash
cd fortigate-api-inventory
```

2. Install required Python packages:
```bash
pip install -r requirements.txt
```

Or install manually:
```bash
pip install requests urllib3
```

## FortiGate API Token Generation

### Via GUI (Recommended for Testing)

1. Log in to your FortiGate web interface

2. Navigate to **System > Administrators**

3. Click **Create New > REST API Admin**

4. Configure the administrator:
   - **Username**: Choose a descriptive name (e.g., `api_inventory`)
   - **Administrator Profile**: Select an appropriate profile with at least:
     - Read access to System Configuration
     - Read access to User & Device Monitor
   - **Trusted Hosts**: Add your client IP address or subnet
     - For local testing, you can add `0.0.0.0/0` (⚠️ not recommended for production)
   - **CORS Allow Origin**: Leave empty unless needed
   - **Comments**: Add a description (e.g., "API access for inventory script")

5. Click **OK**

6. **IMPORTANT**: The API token will be displayed **only once**. Copy it immediately!
   - Example token: `kbpxmqg3Hm0Q1z7gpc9fqwxyz1234567`

7. If you lose the token, you can regenerate it:
   - Go back to **System > Administrators**
   - Edit the REST API admin account
   - Click the **Regenerate** button next to the API key field

### Via CLI (Advanced)

```bash
# Connect to FortiGate CLI via SSH

# Create administrator profile (if needed)
config system accprofile
    edit "api_readonly"
        set secfabgrp read
        set ftviewgrp read
        set authgrp read
        set sysgrp read
        set netgrp read
        set loggrp read
        set fwgrp read
        set vpngrp read
        set utmgrp read
        set wanoptgrp read
        set wifi read
    next
end

# Create REST API admin
config system api-user
    edit "api_inventory"
        set accprofile "api_readonly"
        set vdom "root"
        config trusthost
            edit 1
                set ipv4-trusthost 0.0.0.0/0
            next
        end
    next
end

# Retrieve the generated token
execute api-user generate-key api_inventory
```

### Recommended Administrator Profile Permissions

For inventory retrieval, the API account needs minimal permissions:

| Permission Category | Access Level |
|---------------------|--------------|
| System Configuration | Read |
| User & Device | Read |
| Network | Read (optional, for interface info) |
| Log & Report | None |
| Security Fabric | Read (optional) |

## Configuration

### Method 1: Environment Variables (Recommended)

```bash
export FORTIGATE_HOST=192.168.1.99
export FORTIGATE_TOKEN=kbpxmqg3Hm0Q1z7gpc9fqwxyz1234567
export VERIFY_SSL=false
export OUTPUT_FILE=fortigate_inventory.json
```

### Method 2: .env File (Alternative)

1. Copy the example environment file:
```bash
cp .env.example .env
```

2. Edit `.env` with your values:
```bash
FORTIGATE_HOST=192.168.1.99
FORTIGATE_TOKEN=your_actual_token_here
VERIFY_SSL=false
OUTPUT_FILE=fortigate_inventory.json
```

3. Load the environment variables:
```bash
source .env  # or use: export $(cat .env | xargs)
```

## Usage

### Basic Usage

```bash
# Set environment variables
export FORTIGATE_HOST=192.168.1.99
export FORTIGATE_TOKEN=your_api_token_here

# Run the script
python3 fortigate_inventory.py
```

### Make Script Executable (Optional)

```bash
chmod +x fortigate_inventory.py
./fortigate_inventory.py
```

### Example Output

```
Connecting to FortiGate at: 192.168.1.99
SSL Verification: False
--------------------------------------------------------------------------------
Retrieving device inventory...
  - Found 15 devices in inventory
Retrieving ARP table...
  - Found 23 ARP entries
Retrieving DHCP leases...
  - Found 18 DHCP leases

Consolidating asset information...

================================================================================
Hostname             | IP Address      | MAC Address       | Source
================================================================================
DESKTOP-ABC123       | 192.168.1.101   | 00:1A:2B:3C:4D:5E | device_inventory
laptop-user1         | 192.168.1.102   | 00:1A:2B:3C:4D:5F | dhcp_lease
N/A                  | 192.168.1.103   | 00:1A:2B:3C:4D:60 | arp_table
================================================================================
Total assets: 25

Asset inventory saved to: fortigate_inventory.json

Sample detailed asset information:
{
  "mac": "00:1A:2B:3C:4D:5E",
  "hostname": "DESKTOP-ABC123",
  "ip": "192.168.1.101",
  "os": "Windows 10",
  "user": "john.doe",
  "last_seen": 1699564800,
  "source": "device_inventory"
}
```

## Output Files

The script generates a JSON file (default: `fortigate_inventory.json`) with the following structure:

```json
{
  "timestamp": "2024-11-07T12:34:56Z",
  "total_assets": 25,
  "assets": [
    {
      "mac": "00:1A:2B:3C:4D:5E",
      "hostname": "DESKTOP-ABC123",
      "ip": "192.168.1.101",
      "os": "Windows 10",
      "user": "john.doe",
      "last_seen": 1699564800,
      "source": "device_inventory"
    }
  ]
}
```

## API Endpoints Used

The script queries the following FortiGate REST API v2 endpoints:

1. **`/api/v2/monitor/user/device/query`** - Device inventory with detailed information
2. **`/api/v2/monitor/system/arp`** - ARP table entries
3. **`/api/v2/monitor/system/dhcp`** - DHCP lease information

## Troubleshooting

### Connection Refused

**Problem**: `Connection refused` or `Failed to establish connection`

**Solutions**:
- Verify the FortiGate IP address is correct
- Ensure HTTPS admin access is enabled on the FortiGate interface
- Check firewall rules allow access from your client IP
- Verify the management interface is accessible

### Authentication Failed (401 Unauthorized)

**Problem**: `401 Unauthorized` or `Invalid API token`

**Solutions**:
- Verify your API token is correct (copy-paste carefully)
- Check if the token was regenerated (old tokens become invalid)
- Ensure the API admin account is enabled
- Verify the account has not expired

### Forbidden (403)

**Problem**: `403 Forbidden` error

**Solutions**:
- Check trusted hosts configuration includes your client IP
- Verify the administrator profile has sufficient read permissions
- Ensure VDOM access is configured correctly (if using VDOMs)

### SSL Certificate Error

**Problem**: `SSL: CERTIFICATE_VERIFY_FAILED`

**Solutions**:
- Set `VERIFY_SSL=false` for self-signed certificates
- Or install the FortiGate CA certificate in your system trust store

### No Data Returned

**Problem**: Script runs but shows 0 devices

**Solutions**:
- Verify devices are actually connected and active
- Check administrator profile has "User & Device" read permission
- Try accessing the FortiGate web UI to confirm devices are visible
- Some endpoints may require specific FortiGate features to be enabled

### Import Errors

**Problem**: `ModuleNotFoundError: No module named 'requests'`

**Solution**:
```bash
pip install -r requirements.txt
```

## Security Best Practices

1. **Token Storage**: Never commit API tokens to version control
   - Add `.env` to `.gitignore`
   - Use environment variables or secure vaults

2. **Minimal Permissions**: Create API accounts with read-only access
   - Only grant necessary permissions
   - Use specific administrator profiles

3. **Trusted Hosts**: Restrict API access to specific IP addresses
   - Avoid `0.0.0.0/0` in production
   - Use your specific management subnet

4. **Token Rotation**: Regularly regenerate API tokens
   - Implement token rotation policy
   - Monitor API access logs

5. **SSL Verification**: Enable SSL verification in production
   - Install proper SSL certificates on FortiGate
   - Set `VERIFY_SSL=true`

## API Documentation References

- [FortiGate REST API Administrator Guide](https://docs.fortinet.com/document/fortigate/7.6.4/administration-guide/940602/using-apis)
- [REST API Administrator](https://docs.fortinet.com/document/fortigate/7.6.4/administration-guide/399023/rest-api-administrator)
- [FortiOS REST API Reference](https://fndn.fortinet.net/) (Requires FNDN account)

## Support and Contributions

For issues, questions, or contributions, please open an issue or pull request.

## License

This script is provided as-is for educational and testing purposes.

## Version History

- **v1.0** (2024-11-07): Initial release
  - Token-based authentication
  - Multi-source inventory retrieval
  - JSON export functionality
  - Console table output
