# get-configuration output Schema

```txt
http://schema.nethserver.org/visitors/get-configuration-output.json
```

Get visitors configuration

| Abstract            | Extensible | Status         | Identifiable | Custom Properties | Additional Properties | Access Restrictions | Defined In                                                                                     |
| :------------------ | :--------- | :------------- | :----------- | :---------------- | :-------------------- | :------------------ | :--------------------------------------------------------------------------------------------- |
| Can be instantiated | No         | Unknown status | No           | Forbidden         | Allowed               | none                | [get-configuration-output.json](visitors/get-configuration-output.json "open original schema") |

## get-configuration output Type

`object` ([get-configuration output](get-configuration-output.md))

## get-configuration output Examples

```json
{
  "host": "visitors.example.org",
  "http2https": true,
  "lets_encrypt": false,
  "ldap_domain": "ad.example.org",
  "ldap_domain_list": [
    "ad.example.org"
  ],
  "admin_group": "visitors-admin",
  "ip_allowlist": [
    "192.168.1.0/24"
  ]
}
```

# get-configuration output Properties

| Property                              | Type      | Required | Nullable       | Defined by                                                                                                                                                                             |
| :------------------------------------ | :-------- | :------- | :------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [host](#host)                         | `string`  | Required | cannot be null | [get-configuration output](get-configuration-output-properties-host.md "http://schema.nethserver.org/visitors/get-configuration-output.json#/properties/host")                         |
| [http2https](#http2https)             | `boolean` | Required | cannot be null | [get-configuration output](get-configuration-output-properties-http2https.md "http://schema.nethserver.org/visitors/get-configuration-output.json#/properties/http2https")             |
| [lets_encrypt](#lets_encrypt)         | `boolean` | Required | cannot be null | [get-configuration output](get-configuration-output-properties-lets_encrypt.md "http://schema.nethserver.org/visitors/get-configuration-output.json#/properties/lets_encrypt")         |
| [ldap_domain](#ldap_domain)           | `string`  | Required | cannot be null | [get-configuration output](get-configuration-output-properties-ldap_domain.md "http://schema.nethserver.org/visitors/get-configuration-output.json#/properties/ldap_domain")           |
| [ldap_domain_list](#ldap_domain_list) | `array`   | Required | cannot be null | [get-configuration output](get-configuration-output-properties-ldap_domain_list.md "http://schema.nethserver.org/visitors/get-configuration-output.json#/properties/ldap_domain_list") |
| [admin_group](#admin_group)           | `string`  | Required | cannot be null | [get-configuration output](get-configuration-output-properties-admin_group.md "http://schema.nethserver.org/visitors/get-configuration-output.json#/properties/admin_group")           |
| [ip_allowlist](#ip_allowlist)         | `array`   | Required | cannot be null | [get-configuration output](get-configuration-output-properties-ip_allowlist.md "http://schema.nethserver.org/visitors/get-configuration-output.json#/properties/ip_allowlist")         |

## host



`host`

* is required

* Type: `string`

* cannot be null

* defined in: [get-configuration output](get-configuration-output-properties-host.md "http://schema.nethserver.org/visitors/get-configuration-output.json#/properties/host")

### host Type

`string`

## http2https



`http2https`

* is required

* Type: `boolean`

* cannot be null

* defined in: [get-configuration output](get-configuration-output-properties-http2https.md "http://schema.nethserver.org/visitors/get-configuration-output.json#/properties/http2https")

### http2https Type

`boolean`

## lets_encrypt



`lets_encrypt`

* is required

* Type: `boolean`

* cannot be null

* defined in: [get-configuration output](get-configuration-output-properties-lets_encrypt.md "http://schema.nethserver.org/visitors/get-configuration-output.json#/properties/lets_encrypt")

### lets_encrypt Type

`boolean`

## ldap_domain



`ldap_domain`

* is required

* Type: `string`

* cannot be null

* defined in: [get-configuration output](get-configuration-output-properties-ldap_domain.md "http://schema.nethserver.org/visitors/get-configuration-output.json#/properties/ldap_domain")

### ldap_domain Type

`string`

## ldap_domain_list



`ldap_domain_list`

* is required

* Type: `string[]`

* cannot be null

* defined in: [get-configuration output](get-configuration-output-properties-ldap_domain_list.md "http://schema.nethserver.org/visitors/get-configuration-output.json#/properties/ldap_domain_list")

### ldap_domain_list Type

`string[]`

## admin_group



`admin_group`

* is required

* Type: `string`

* cannot be null

* defined in: [get-configuration output](get-configuration-output-properties-admin_group.md "http://schema.nethserver.org/visitors/get-configuration-output.json#/properties/admin_group")

### admin_group Type

`string`

## ip_allowlist



`ip_allowlist`

* is required

* Type: `string[]`

* cannot be null

* defined in: [get-configuration output](get-configuration-output-properties-ip_allowlist.md "http://schema.nethserver.org/visitors/get-configuration-output.json#/properties/ip_allowlist")

### ip_allowlist Type

`string[]`
