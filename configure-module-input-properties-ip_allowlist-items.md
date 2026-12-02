# Untitled string in configure-module input Schema

```txt
http://schema.nethserver.org/visitors/configure-module-input.json#/properties/ip_allowlist/items
```



| Abstract            | Extensible | Status         | Identifiable            | Custom Properties | Additional Properties | Access Restrictions | Defined In                                                                                   |
| :------------------ | :--------- | :------------- | :---------------------- | :---------------- | :-------------------- | :------------------ | :------------------------------------------------------------------------------------------- |
| Can be instantiated | No         | Unknown status | Unknown identifiability | Forbidden         | Allowed               | none                | [configure-module-input.json\*](visitors/configure-module-input.json "open original schema") |

## items Type

`string`

## items Constraints

**pattern**: the string must match the following regular expression:&#x20;

```regexp
^[0-9a-fA-F:.]+(/[0-9]{1,3})?$
```

[try pattern](https://regexr.com/?expression=%5E%5B0-9a-fA-F%3A.%5D%2B\(%2F%5B0-9%5D%7B1%2C3%7D\)%3F%24 "try regular expression with regexr.com")
