# Networking and access

## Proposed default

Applications are available only to approved LAN clients and enrolled remote
devices. No public application ingress by default. Administrative access is
more restricted than ordinary family access.

A private network is an access layer, not a replacement for application
authentication, TLS, or service-level authorization.

## Questions before selecting remote access

- Does the router support the required forwarding and local DNS behavior?
- Is there a reachable public IPv4 address, CGNAT, usable IPv6, or double NAT?
- Is the external address stable, and is dynamic DNS acceptable?
- What is the measured home upload bandwidth?
- Which client networks block UDP or have overlapping private address ranges?
- Can the router provide guest/IoT separation without moving core DNS onto the server?
- Is a domain owned, and can its DNS API provide narrowly scoped credentials?

These require private inventory and real network tests, not assumptions from a diagram.

## WireGuard and alternatives

Plain WireGuard is the proposed first option if a practical reachable endpoint
exists and device enrollment is manageable.

It provides encrypted peer connectivity. It does not automatically provide
identity lifecycle, service DNS, relay infrastructure, or firewall policy.

| Situation | Possible approach | Cost |
| --- | --- | --- |
| Reachable home endpoint | Router forwarding to WireGuard, or carefully reviewed IPv6 access | Router/firewall administration and endpoint naming |
| No reachable home endpoint | Outbound home connection to a reachable WireGuard hub | Relay/VPS cost, routing, trust and maintenance |
| Difficult roaming or enrollment | Evaluate a managed or self-hosted overlay | Coordination dependencies, feature/support tradeoffs |
| No immediate remote-use requirement | Start LAN-only | Remote access deliberately unavailable |

CGNAT does not automatically mandate a VPS. First evaluate usable IPv6, ISP
options, or another acceptable connectivity method.

WireGuard persistent keepalives can preserve an existing NAT mapping. They do
not create public reachability through arbitrary CGNAT.

## Peer and network policy

- One peer identity per device, so a lost phone can be revoked independently.
- Give family devices application access, not unrestricted administrative routes.
- Do not use a shared exported VPN profile for every person.
- Define split-tunnel routes explicitly; full-tunnel internet routing is a separate feature.
- Account for overlapping home, remote, container, and guest subnets.
- Test both IPv4 and IPv6 exposure. Disabling access on one does not protect the other.
- Define who distributes profiles, approves new peers, and revokes old devices.

`AllowedIPs` participates in WireGuard routing and peer address selection.
It does not replace destination-port firewall rules or application permissions.

## Names and DNS

Two sensible naming strategies:

| Strategy | Advantages | Tradeoffs |
| --- | --- | --- |
| Internal names under `home.arpa` | No public domain required; local naming intent is explicit | Local DNS and private CA trust on clients |
| Private subdomains of an owned domain | Publicly trusted certificates possible; consistent service URLs | DNS provider dependency, domain renewal, certificate metadata exposure |

Names such as `photos.example.com` in discussion are placeholders.
Avoid inventing a production domain before ownership and certificate strategy
are decided. Avoid `.local` for ordinary service DNS because it is associated
with multicast DNS.

Router DNS is sufficient only if it supports the required records and client
behavior. Technitium or another resolver should solve a demonstrated need,
not be installed merely because it offers more settings.

VPN clients also need a reliable resolver path. Test phones and browsers that
use encrypted DNS or private-relay features instead of assuming router DNS wins.

Keep core household networking independent of the experimental server where
possible. If the server becomes household DNS, plan its outage fallback.

## HTTPS: choose the trust model

Caddy is a proposed reverse proxy, but “automatic HTTPS” does not remove the
need to choose how certificates are issued and trusted.

| Option | Requirements | Important consequence |
| --- | --- | --- |
| Caddy internal CA | Persistent CA state; trust installed on every relevant client | Some native/mobile apps may not trust user-installed roots |
| Public CA using DNS-01 | Owned domain, supported Caddy DNS module, restricted DNS API secret | Does not require public application ports; public certificate metadata |
| Public CA using HTTP/TLS challenge | Public reachability on the required challenge port | Conflicts with a simple closed-ingress baseline unless deliberately designed |

Recommended direction: decide based on actual phone/native-app support.
For a family system with incompatible private-CA clients, an owned domain with
DNS-01 may be worth the dependency. Otherwise internal names and a private CA
may be enough.

DNS-01 proves domain control; it does not make the application publicly
reachable or private by itself. Application listeners and firewall rules
still determine exposure.

Use generic service names rather than sensitive personal information in DNS.
If certificate transparency exposure matters, review certificate naming
explicitly. Do not promise that a wildcard certificate hides all traffic metadata.

## Exposure matrix to implement and test

| Interface or service | Intended access |
| --- | --- |
| WireGuard endpoint | Untrusted networks only if needed for remote enrollment/use |
| Private HTTPS proxy | Approved LAN and VPN clients |
| SSH | Administrator devices only |
| Database ports | Required application identities/networks only; never general client access |
| Container backends | Loopback or deliberately scoped private interfaces |
| Monitoring/admin endpoints | Administrator access only |
| Agent sandboxes | Minimal outbound access; no implicit reachability to household services |

Container port publishing must be reviewed: an omitted bind address may expose
a port on all host interfaces. A reverse proxy does not close backend ports.

## Acceptance evidence

Before calling remote access ready, test:

1. A phone on mobile data reaches an allowed app with valid TLS.
2. The same device cannot reach SSH, databases, or another person's private content.
3. Revoking that device removes access.
4. Ordinary internet clients cannot reach private application or backend ports.
5. DNS and local apps behave as intended during an internet outage.
6. Reboot restores network access without an interactive graphical login.

None of these tests has been run; there is no network configuration yet.
