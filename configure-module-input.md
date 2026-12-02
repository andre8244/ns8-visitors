# configure-module input Schema

```txt
http://schema.nethserver.org/visitors/configure-module-input.json
```

Configure visitors

| Abstract            | Extensible | Status         | Identifiable | Custom Properties | Additional Properties | Access Restrictions | Defined In                                                                                 |
| :------------------ | :--------- | :------------- | :----------- | :---------------- | :-------------------- | :------------------ | :----------------------------------------------------------------------------------------- |
| Can be instantiated | No         | Unknown status | No           | Forbidden         | Allowed               | none                | [configure-module-input.json](visitors/configure-module-input.json "open original schema") |

## configure-module input Type

`object` ([configure-module input](configure-module-input.md))

## configure-module input Examples

```json
{
  "host": "visitors.example.org",
  "http2https": true,
  "lets_encrypt": false,
  "ldap_domain": "ad.example.org",
  "admin_group": "visitors-admin",
  "ip_allowlist": [
    "192.168.1.0/24"
  ]
}
```

# configure-module input Properties

| Property                      | Type      | Required | Nullable       | Defined by                                                                                                                                                               |
| :---------------------------- | :-------- | :------- | :------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [host](#host)                 | `string`  | Required | cannot be null | [configure-module input](configure-module-input-properties-host.md "http://schema.nethserver.org/visitors/configure-module-input.json#/properties/host")                 |
| [http2https](#http2https)     | `boolean` | Optional | cannot be null | [configure-module input](configure-module-input-properties-http2https.md "http://schema.nethserver.org/visitors/configure-module-input.json#/properties/http2https")     |
| [lets_encrypt](#lets_encrypt) | `boolean` | Optional | cannot be null | [configure-module input](configure-module-input-properties-lets_encrypt.md "http://schema.nethserver.org/visitors/configure-module-input.json#/properties/lets_encrypt") |
| [ldap_domain](#ldap_domain)   | `string`  | Required | cannot be null | [configure-module input](configure-module-input-properties-ldap_domain.md "http://schema.nethserver.org/visitors/configure-module-input.json#/properties/ldap_domain")   |
| [admin_group](#admin_group)   | `string`  | Required | cannot be null | [configure-module input](configure-module-input-properties-admin_group.md "http://schema.nethserver.org/visitors/configure-module-input.json#/properties/admin_group")   |
| [ip_allowlist](#ip_allowlist) | `array`   | Optional | cannot be null | [configure-module input](configure-module-input-properties-ip_allowlist.md "http://schema.nethserver.org/visitors/configure-module-input.json#/properties/ip_allowlist") |

## host

Host name of the web application, like 'visitors.example.org'

`host`

* is required

* Type: `string`

* cannot be null

* defined in: [configure-module input](configure-module-input-properties-host.md "http://schema.nethserver.org/visitors/configure-module-input.json#/properties/host")

### host Type

`string`

### host Constraints

**pattern**: the string must match the following regular expression:&#x20;

```regexp
\.
```

[try pattern](https://regexr.com/?expression=%5C. "try regular expression with regexr.com")

**hostname**: the string must be a hostname, according to [RFC 1123, section 2.1](https://tools.ietf.org/html/rfc1123 "check the specification")

## http2https

Redirect all the HTTP requests to HTTPS

`http2https`

* is optional

* Type: `boolean`

* cannot be null

* defined in: [configure-module input](configure-module-input-properties-http2https.md "http://schema.nethserver.org/visitors/configure-module-input.json#/properties/http2https")

### http2https Type

`boolean`

### http2https Default Value

The default value is:

```json
true
```

## lets_encrypt

Request a valid Let's Encrypt certificate

`lets_encrypt`

* is optional

* Type: `boolean`

* cannot be null

* defined in: [configure-module input](configure-module-input-properties-lets_encrypt.md "http://schema.nethserver.org/visitors/configure-module-input.json#/properties/lets_encrypt")

### lets_encrypt Type

`boolean`

### lets_encrypt Default Value

The default value is:

```json
false
```

## ldap_domain

User domain used to authenticate admins

`ldap_domain`

* is required

* Type: `string`

* cannot be null

* defined in: [configure-module input](configure-module-input-properties-ldap_domain.md "http://schema.nethserver.org/visitors/configure-module-input.json#/properties/ldap_domain")

### ldap_domain Type

`string`

### ldap_domain Constraints

**minimum length**: the minimum number of characters for this string is: `1`

## admin_group

Members of this LDAP group get the admin view

`admin_group`

* is required

* Type: `string`

* cannot be null

* defined in: [configure-module input](configure-module-input-properties-admin_group.md "http://schema.nethserver.org/visitors/configure-module-input.json#/properties/admin_group")

### admin_group Type

`string`

### admin_group Constraints

**pattern**: the string must match the following regular expression:&#x20;

```regexp
^[a-zA-Z0-9_.-]+$
```

[try pattern](https://regexr.com/?expression=%5E%5Ba-zA-Z0-9_.-%5D%2B%24 "try regular expression with regexr.com")

## ip_allowlist

IP addresses or CIDR networks allowed to reach the web application. Empty means no restriction

`ip_allowlist`

* is optional

* Type: `string[]`

* cannot be null

* defined in: [configure-module input](configure-module-input-properties-ip_allowlist.md "http://schema.nethserver.org/visitors/configure-module-input.json#/properties/ip_allowlist")

### ip_allowlist Type

`string[]`

### ip_allowlist Default Value

The default value is:

```json
[]
```
