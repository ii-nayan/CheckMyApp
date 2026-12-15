"""Explicit capability rules, not a malware classifier."""
FEATURES = {
 'camera':'Take photos / scan QR codes or documents', 'microphone':'Record audio / voice calls',
 'contacts':'Use or manage contacts', 'sms':'Read/send SMS or provide SMS backup',
 'calls':'Phone calling / call history', 'location':'Maps / navigation / location features',
 'background_location':'Location tracking while not in use', 'media':'Browse photos, video or music',
 'files':'Manage files / backups', 'calendar':'Use calendar events',
 'bluetooth':'Connect nearby Bluetooth devices', 'health':'Fitness / body sensor features',
 'notifications':'Send notifications', 'overlay':'Display floating controls over other apps',
 'accessibility':'Provide accessibility assistance / device automation',
 'packages':'Manage installed apps', 'install':'Install app packages',
 'accounts':'Integrate device accounts', 'network':'Connect to internet / sync',
 'background':'Scheduled reminders / background work', 'flashlight':'Control camera flash / torch'
}
# key: explanation, capability, sensitivity
RAW = {
 'CAMERA':('Access the camera for photos, video, scanning or some flashlight implementations.','camera','Sensitive'),
 'RECORD_AUDIO':('Capture audio from the microphone when access is granted.','microphone','Sensitive'),
 'READ_CONTACTS':('Read names, phone numbers and other stored contact details.','contacts','Sensitive'),
 'WRITE_CONTACTS':('Add, change or delete contacts.','contacts','Sensitive'),
 'READ_SMS':('Read stored SMS messages, which may contain private conversations or codes.','sms','Sensitive'),
 'RECEIVE_SMS':('Receive incoming SMS messages.','sms','Sensitive'),
 'SEND_SMS':('Send SMS messages; messages may incur charges.','sms','Sensitive'),
 'RECEIVE_MMS':('Receive multimedia messages.','sms','Sensitive'),
 'RECEIVE_WAP_PUSH':('Receive WAP push messages.','sms','Sensitive'),
 'READ_CALL_LOG':('Read records of incoming, outgoing and missed calls.','calls','Sensitive'),
 'WRITE_CALL_LOG':('Modify call-history records.','calls','Sensitive'),
 'CALL_PHONE':('Initiate phone calls without the user entering the number in the dialer.','calls','Sensitive'),
 'READ_PHONE_STATE':('Read certain phone and cellular state information; available identifiers depend on Android version.','calls','Sensitive'),
 'READ_PHONE_NUMBERS':('Read phone numbers available to the device, subject to Android restrictions.','calls','Sensitive'),
 'ANSWER_PHONE_CALLS':('Answer incoming phone calls.','calls','Sensitive'),
 'ACCESS_FINE_LOCATION':('Request precise device location; actual precision depends on the user grant.','location','Sensitive'),
 'ACCESS_COARSE_LOCATION':('Request approximate device location.','location','Sensitive'),
 'ACCESS_BACKGROUND_LOCATION':('Request location access while the app is not in active use.','background_location','Sensitive'),
 'READ_EXTERNAL_STORAGE':('Read shared storage on older Android versions; scope depends on Android and target SDK.','media','Sensitive'),
 'WRITE_EXTERNAL_STORAGE':('Write shared storage on older Android versions; restricted or ineffective on newer versions.','files','Sensitive'),
 'READ_MEDIA_IMAGES':('Read shared images, subject to Android media-access controls.','media','Sensitive'),
 'READ_MEDIA_VIDEO':('Read shared videos, subject to Android media-access controls.','media','Sensitive'),
 'READ_MEDIA_AUDIO':('Read shared audio files.','media','Sensitive'),
 'READ_MEDIA_VISUAL_USER_SELECTED':('Access photos and videos explicitly selected by the user.','media','Sensitive'),
 'ACCESS_MEDIA_LOCATION':('Access unredacted location metadata in shared photos when permitted.','location','Sensitive'),
 'MANAGE_EXTERNAL_STORAGE':('Request broad shared-file access through special system settings.','files','Special access'),
 'READ_CALENDAR':('Read calendar events and their details.','calendar','Sensitive'),
 'WRITE_CALENDAR':('Create, edit or delete calendar events.','calendar','Sensitive'),
 'BLUETOOTH_CONNECT':('Connect to paired Bluetooth devices.','bluetooth','Sensitive'),
 'BLUETOOTH_SCAN':('Discover nearby Bluetooth devices; scanning may reveal nearby-device information.','bluetooth','Sensitive'),
 'BLUETOOTH_ADVERTISE':('Make the device discoverable to nearby Bluetooth devices.','bluetooth','Sensitive'),
 'BLUETOOTH':('Use legacy Bluetooth communication APIs.','bluetooth','Standard'),
 'BLUETOOTH_ADMIN':('Use legacy Bluetooth discovery and management APIs.','bluetooth','Standard'),
 'BODY_SENSORS':('Read data from supported body sensors, such as heart-rate sensors.','health','Sensitive'),
 'BODY_SENSORS_BACKGROUND':('Read supported body sensors in the background when permitted.','health','Sensitive'),
 'ACTIVITY_RECOGNITION':('Recognize physical activity such as walking.','health','Sensitive'),
 'POST_NOTIFICATIONS':('Post notifications after applicable user approval.','notifications','Sensitive'),
 'SYSTEM_ALERT_WINDOW':('Request permission to draw overlays on top of other apps.','overlay','Special access'),
 'REQUEST_INSTALL_PACKAGES':('Request installation of APKs; does not silently grant installation rights.','install','Special access'),
 'QUERY_ALL_PACKAGES':('Request broad visibility of installed apps.','packages','Sensitive'),
 'GET_ACCOUNTS':('Access account information available under Android account restrictions.','accounts','Sensitive'),
 'INTERNET':('Open network connections. This alone does not prove data is being transmitted.','network','Standard'),
 'ACCESS_NETWORK_STATE':('Check whether networks are available and connected.','network','Standard'),
 'ACCESS_WIFI_STATE':('Read available Wi-Fi connection state under platform restrictions.','network','Standard'),
 'CHANGE_WIFI_STATE':('Request Wi-Fi state changes where Android allows it.','network','Standard'),
 'NEARBY_WIFI_DEVICES':('Discover or connect to nearby Wi-Fi devices when permitted.','network','Sensitive'),
 'WAKE_LOCK':('Keep the processor or screen awake for tasks.','background','Standard'),
 'RECEIVE_BOOT_COMPLETED':('Receive a notification after device startup to schedule or resume work.','background','Standard'),
 'FOREGROUND_SERVICE':('Run foreground services with user-visible indications, subject to Android rules.','background','Standard'),
 'SCHEDULE_EXACT_ALARM':('Request precise alarm scheduling through special access on applicable versions.','background','Special access'),
 'USE_EXACT_ALARM':('Schedule exact alarms for qualifying use cases on applicable versions.','background','Standard'),
 'REQUEST_IGNORE_BATTERY_OPTIMIZATIONS':('Ask the user to exempt the app from some battery optimizations.','background','Special access'),
 'VIBRATE':('Control device vibration for feedback and alerts.',None,'Standard'),
 'USE_BIOMETRIC':('Ask Android to authenticate the user using supported biometrics; does not expose biometric templates.',None,'Standard'),
 'USE_FINGERPRINT':('Use the older fingerprint-authentication API; does not read raw fingerprints.',None,'Standard'),
 'NFC':('Communicate using near-field communication.',None,'Standard'),
 'FLASHLIGHT':('Legacy declaration related to controlling the camera flash.','flashlight','Standard'),
 'BIND_ACCESSIBILITY_SERVICE':('Protect an accessibility service; enabling the service is a separate user action.','accessibility','Special access'),
 'BIND_NOTIFICATION_LISTENER_SERVICE':('Protect a notification-listener service; notification access requires separate user approval.',None,'Special access'),
 'BIND_DEVICE_ADMIN':('Protect a device-administration receiver; activation and policy scope are separate.',None,'Special access'),
 'BIND_VPN_SERVICE':('Protect a VPN service; establishing a VPN normally requires system-mediated approval.',None,'Special access'),
}
PRESETS = {'calculator':[], 'flashlight':['flashlight'], 'camera':['camera','media'],
 'gallery':['media'], 'file_manager':['files','media'], 'notes':[],
 'messaging':['network','notifications'], 'maps':['location','network'],
 'music':['media'], 'fitness':['health'], 'browser':['network'], 'other':[]}

def explain(name, details=None, features=(), known_purpose=False, declaration=None):
    short = name.removeprefix('android.permission.')
    standard = name.startswith('android.permission.')
    item = RAW.get(short) if standard else None
    details = details or {}
    if isinstance(details, (list, tuple)):
        details = dict(zip(("protectionLevel", "label", "description"), details))
    if item:
        explanation, capability, sensitivity = item
        source = 'Curated explanation'
    else:
        explanation = details.get('description') or ('An app-defined permission. Its meaning must be checked in the declaring app; the name alone is not enough.' if not standard else 'No plain-language entry is available in this catalogue. Check the Android reference for this permission.')
        capability, sensitivity, source = None, 'Unknown', 'Android metadata' if details.get('description') else 'Unmapped'
    selected = set(features)
    matched = capability in selected or (short == 'CAMERA' and 'flashlight' in selected) or (capability == 'media' and 'files' in selected)
    if sensitivity == 'Unknown':
        status, reason = 'Unknown', 'No reliable purpose mapping is available; this is not automatically suspicious.'
    elif not capability:
        status, reason = 'Context needed' if sensitivity == 'Special access' else 'Informational', 'Review the stated capability and Android restrictions. No necessity judgment was made.'
    elif matched:
        status, reason = 'Feature match', 'A declared feature could explain this access. This is not proof of safe or necessary use.'
    elif sensitivity == 'Standard':
        status, reason = 'Informational', 'Common supporting capability. Not flagged solely because it is absent from the feature list.'
    elif not known_purpose:
        status, reason = 'Context needed', 'Select a purpose and all advertised features before assessing necessity.'
    else:
        status, reason = 'Review', f'No selected feature explains {capability.replace("_", " ")} access. Confirm whether the app has an additional feature before calling this unnecessary.'
    return {'name':name,'short':short,'explanation':explanation,'capability':capability,'sensitivity':sensitivity,
            'status':status,'reason':reason,'source':source,'protection_level':details.get('protectionLevel','Not resolved'),
            'declaration':declaration or {}}
