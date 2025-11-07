# FortiGate API Inventory - Quick Start Guide

This guide will help you quickly get started with retrieving asset inventory from your FortiGate firewall.

## Prerequisites Checklist

- [ ] Python 3.6+ installed
- [ ] Network access to FortiGate firewall
- [ ] FortiGate admin credentials (to create API token)

## Step 1: Install Dependencies

```bash
cd fortigate-api-inventory
pip install -r requirements.txt
```

## Step 2: Create API Token on FortiGate

### Option A: Using Web GUI (Easier)

1. Open your FortiGate web interface: `https://YOUR_FORTIGATE_IP`
2. Log in with admin credentials
3. Go to: **System > Administrators**
4. Click: **Create New > REST API Admin**
5. Configure:
   - **Username**: `api_inventory`
   - **Administrator Profile**: Select profile with read permissions (e.g., `prof_admin` or create custom)
   - **Trusted Hosts**: Add your computer's IP (or `0.0.0.0/0` for testing)
6. Click **OK**
7. **COPY THE TOKEN IMMEDIATELY** - it only shows once!

Example token: `kbpxmqg3Hm0Q1z7gpc9fqwxyz1234567`

### Option B: Using CLI (Advanced)

```bash
# SSH to FortiGate
ssh admin@YOUR_FORTIGATE_IP

# Create API user
config system api-user
    edit "api_inventory"
        set accprofile "prof_admin"
        set vdom "root"
        config trusthost
            edit 1
                set ipv4-trusthost 0.0.0.0/0
            next
        end
    next
end

# Generate and display token
execute api-user generate-key api_inventory
```

## Step 3: Configure Script

Set environment variables with your FortiGate details:

```bash
# Replace with your FortiGate IP address
export FORTIGATE_HOST=192.168.1.99

# Replace with the token you copied
export FORTIGATE_TOKEN=kbpxmqg3Hm0Q1z7gpc9fqwxyz1234567

# Use false for self-signed certificates (typical for local FortiGate)
export VERIFY_SSL=false
```

**Alternative**: Use a `.env` file

```bash
# Copy example file
cp .env.example .env

# Edit .env with your values
nano .env  # or use your preferred editor

# Load the variables
source .env
```

## Step 4: Run the Script

```bash
python3 fortigate_inventory.py
```

## Expected Output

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
DESKTOP-PC01         | 192.168.1.101   | 00:1A:2B:3C:4D:5E | device_inventory
laptop-01            | 192.168.1.102   | 00:1A:2B:3C:4D:5F | dhcp_lease
================================================================================
Total assets: 25

Asset inventory saved to: fortigate_inventory.json
```

## What the Script Does

1. **Connects** to your FortiGate using the API token
2. **Queries** three data sources:
   - Device inventory (`/api/v2/monitor/user/device/query`)
   - ARP table (`/api/v2/monitor/system/arp`)
   - DHCP leases (`/api/v2/monitor/system/dhcp`)
3. **Consolidates** the data by MAC address
4. **Displays** results in a table format
5. **Exports** to JSON file for further analysis

## Troubleshooting

### "FORTIGATE_HOST environment variable not set"

**Solution**: Make sure you've exported the environment variables:
```bash
export FORTIGATE_HOST=192.168.1.99
export FORTIGATE_TOKEN=your_token_here
```

### "Connection refused" or timeout

**Solutions**:
- Verify FortiGate IP is correct: `ping 192.168.1.99`
- Ensure HTTPS admin access is enabled on the FortiGate interface
- Check your firewall allows access to FortiGate management interface

### "401 Unauthorized"

**Solutions**:
- Double-check your API token (copy-paste from FortiGate)
- Verify the API admin account exists and is enabled
- Try regenerating the token in FortiGate

### "403 Forbidden"

**Solutions**:
- Check "Trusted Hosts" includes your IP address
- Verify administrator profile has read permissions for:
  - System Configuration
  - User & Device Monitor

### "SSL: CERTIFICATE_VERIFY_FAILED"

**Solution**: Use `export VERIFY_SSL=false` for self-signed certificates

### Script runs but shows "0 devices"

**Solutions**:
- Check if devices are actually connected to FortiGate
- Verify administrator profile has "User & Device" read permission
- Try viewing devices in FortiGate web UI first to confirm they're visible
- Some features may need to be enabled in FortiGate (like device monitoring)

## Testing Tips

1. **Start small**: Test with a simple ping to verify connectivity
   ```bash
   ping YOUR_FORTIGATE_IP
   ```

2. **Verify web access**: Open FortiGate in browser first
   ```
   https://YOUR_FORTIGATE_IP
   ```

3. **Test API manually** (optional):
   ```bash
   curl -k "https://YOUR_FORTIGATE_IP/api/v2/monitor/system/status?access_token=YOUR_TOKEN"
   ```

4. **Check Python version**:
   ```bash
   python3 --version  # Should be 3.6 or higher
   ```

## What's Next?

- Review the full **README.md** for detailed documentation
- Check the JSON output file: `fortigate_inventory.json`
- Modify the script to fit your specific needs
- Integrate with your asset management or CMDB system

## Need Help?

- See **README.md** for full troubleshooting guide
- Check FortiGate documentation: https://docs.fortinet.com
- Review FortiGate event logs for API access issues

---

**Security Reminder**: Never commit your `.env` file or API tokens to version control!
