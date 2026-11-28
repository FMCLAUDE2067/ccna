/* CCNA RANKED — course content
   ----------------------------------------------------------------
   Everything the app teaches lives in this file. The app code (index.html)
   never needs to change to add lessons: add skills, questions, cards and
   flashcards here and upload this file again.

   Question types
     mcq    : one right answer            ans: index
     multi  : "choose two/three"          ans: [indexes]
     order  : put items in sequence       items: [...] in the CORRECT order
     match  : pair left with right        pairs: [[left,right],...]
     cli    : type the IOS command        prompt, ans: [accepted commands]
     tap    : tap a device or link        diagram, ans: id
     gen    : generated drill             gen: kind (see GENERATORS in index.html)
   Optional on any question
     why     : explanation shown after answering
     whyOpt  : { optionIndex: "why this wrong option is wrong" }
     card    : concept card id, linked when you get it wrong
     sim     : similarity group; a wrong answer pulls another question from the same group
     diagram : topology drawn above the question
*/
window.CCNA = {
version: "1.1.0",
exam: "200-301 CCNA v2.0",

/* Official v2.0 blueprint (Cisco, effective Feb 2027). Weights drive the readiness rank. */
domains: [
  { id:"1", name:"Network Infrastructure and Connectivity", w:25 },
  { id:"2", name:"Switching and Network Access", w:25 },
  { id:"3", name:"IP Routing", w:20 },
  { id:"4", name:"Network Services and Security", w:20 },
  { id:"5", name:"AI, and Network Operations and Management", w:10 }
],
objectives: [
  { id:"1.1", d:"1", t:"Interface and cable issues (copper and fiber)" },
  { id:"1.2", d:"1", t:"Hypervisors, virtual machines and containers" },
  { id:"1.3", d:"1", t:"IPv4 addressing and subnetting" },
  { id:"1.4", d:"1", t:"IPv6 addressing and prefix sizing" },
  { id:"1.5", d:"1", t:"Wireless principles" },
  { id:"1.6", d:"1", t:"Wired and wireless client connectivity" },
  { id:"1.7", d:"1", t:"DHCPv4 client, server and relay" },
  { id:"2.1", d:"2", t:"Switch and router interconnects (trunks, EtherChannel, SVI)" },
  { id:"2.2", d:"2", t:"Edge port attributes (VLAN, PoE, voice, APs)" },
  { id:"2.3", d:"2", t:"CDP and LLDP" },
  { id:"2.4", d:"2", t:"Troubleshooting with show, ping, traceroute, captures" },
  { id:"2.5", d:"2", t:"Rapid PVST+" },
  { id:"3.1", d:"3", t:"Reading the routing table" },
  { id:"3.2", d:"3", t:"IPv4 and IPv6 static routing" },
  { id:"3.3", d:"3", t:"Single-area OSPFv2 and OSPFv3" },
  { id:"3.4", d:"3", t:"HSRP and VRRP" },
  { id:"4.1", d:"4", t:"Local users and AAA (TACACS+, RADIUS)" },
  { id:"4.2", d:"4", t:"SFTP and SCP file management" },
  { id:"4.3", d:"4", t:"NAT and PAT" },
  { id:"4.4", d:"4", t:"DNS records" },
  { id:"4.5", d:"4", t:"IPsec VPNs" },
  { id:"4.6", d:"4", t:"IPv4 ACLs" },
  { id:"4.7", d:"4", t:"Layer 2 security features" },
  { id:"5.1", d:"5", t:"Agentic AI in network operations" },
  { id:"5.2", d:"5", t:"Prompting generative AI for network ops" },
  { id:"5.3", d:"5", t:"Network management approaches" },
  { id:"5.4", d:"5", t:"SNMP" },
  { id:"5.5", d:"5", t:"Ansible and configuration management" },
  { id:"5.6", d:"5", t:"Syslog" }
],

/* The learning path. Units unlock in order, skills unlock in order inside a unit.
   Objectives listed in `planned` show on the tree as "awaiting content". */
units: [
  { id:"u1", title:"Infrastructure and Connectivity", sub:"Domain 1 · 25% of the exam",
    skills:["s-models","s-cables","s-ipv4","s-subnet","s-ipv6","s-dhcp","s-virt","s-rf","s-wsec","s-client"],
    planned:[] },
  { id:"u2", title:"Switching and Network Access", sub:"Domain 2", skills:[], planned:["2.1","2.2","2.3","2.4","2.5"] },
  { id:"u3", title:"IP Routing", sub:"Domain 3", skills:[], planned:["3.1","3.2","3.3","3.4"] },
  { id:"u4", title:"Services and Security", sub:"Domain 4", skills:[], planned:["4.1","4.2","4.3","4.4","4.5","4.6","4.7"] },
  { id:"u5", title:"AI and Operations", sub:"Domain 5", skills:[], planned:["5.1","5.2","5.3","5.4","5.5","5.6"] }
],

skills: [
  { id:"s-models", title:"How Networks Talk", abbr:"OSI", obj:["F"], size:10,
    desc:"OSI and TCP/IP models, PDUs, TCP vs UDP, ports, switches vs routers." },
  { id:"s-cables", title:"Cables and Interfaces", abbr:"L1", obj:["1.1"], size:10,
    desc:"Copper and fiber, cable types, duplex and speed, reading interface errors." },
  { id:"s-ipv4", title:"IPv4 Addressing", abbr:"v4", obj:["1.3"], size:10,
    desc:"Private ranges, masks, prefixes, valid hosts and fixing bad host config." },
  { id:"s-subnet", title:"Subnetting Drills", abbr:"/24", obj:["1.3"], size:10,
    gen:["net","bcast","first","last","hosts","mask","fit"],
    desc:"Endless generated subnetting practice using the block size method." },
  { id:"s-ipv6", title:"IPv6 Addressing", abbr:"v6", obj:["1.4"], size:10,
    gen:["v6short","eui64","v6count"],
    desc:"Address format, compression, address types, EUI-64, SLAAC, DHCPv6 and prefix sizing." },
  { id:"s-dhcp", title:"DHCP on IOS", abbr:"DHCP", obj:["1.7"], size:10,
    desc:"DORA, building IOS pools, exclusions, relay with ip helper-address, and fixing DHCP faults." },
  { id:"s-virt", title:"Virtualization", abbr:"VM", obj:["1.2"], size:10,
    desc:"Type 1 and Type 2 hypervisors, VMs vs containers, and virtual switching." },
  { id:"s-rf", title:"Wireless RF", abbr:"RF", obj:["1.5"], size:10, gen:["dbm","snr"],
    desc:"Bands and channels, how RF behaves, dBm and SNR, and what causes interference." },
  { id:"s-wsec", title:"Wireless Security", abbr:"WPA", obj:["1.5"], size:10,
    desc:"WEP to WPA3, Personal vs Enterprise, SAE, 802.1X and EAP." },
  { id:"s-client", title:"Client Troubleshooting", abbr:"PC", obj:["1.6"], size:10,
    desc:"Fixing wired and Wi-Fi clients on Windows, macOS and Linux." }
],

/* Concept cards: short explainers linked when you get something wrong. */
cards: {
  "osi": { t:"OSI and TCP/IP models", obj:"F", b:
    "<p>Seven OSI layers, bottom to top: <b>Physical, Data Link, Network, Transport, Session, Presentation, Application</b>. Memory aid: <i>Please Do Not Throw Sausage Pizza Away</i>.</p>"+
    "<p>TCP/IP squashes these into four: <b>Link</b> (OSI 1–2), <b>Internet</b> (3), <b>Transport</b> (4), <b>Application</b> (5–7).</p>"+
    "<table><tr><th>Layer</th><th>PDU</th><th>Address / device</th></tr>"+
    "<tr><td>4 Transport</td><td>Segment</td><td>Port numbers</td></tr>"+
    "<tr><td>3 Network</td><td>Packet</td><td>IP address, router</td></tr>"+
    "<tr><td>2 Data Link</td><td>Frame</td><td>MAC address, switch</td></tr>"+
    "<tr><td>1 Physical</td><td>Bits</td><td>Cable, signal</td></tr></table>" },
  "tcpudp": { t:"TCP vs UDP", obj:"F", b:
    "<p><b>TCP</b> is connection-oriented: a three-way handshake (<code>SYN → SYN-ACK → ACK</code>), sequence numbers, acknowledgements, retransmission of lost segments, and flow control with windowing.</p>"+
    "<p><b>UDP</b> just sends. No handshake, no retransmission, smaller header (8 bytes vs 20+). Used where speed beats reliability or the app handles it: voice, video, DNS queries, DHCP, TFTP, SNMP, syslog.</p>" },
  "ports": { t:"Well-known ports", obj:"F", b:
    "<table><tr><th>Port</th><th>Protocol</th><th>Transport</th></tr>"+
    "<tr><td>20/21</td><td>FTP</td><td>TCP</td></tr><tr><td>22</td><td>SSH, SFTP, SCP</td><td>TCP</td></tr>"+
    "<tr><td>23</td><td>Telnet</td><td>TCP</td></tr><tr><td>25</td><td>SMTP</td><td>TCP</td></tr>"+
    "<tr><td>53</td><td>DNS</td><td>UDP (and TCP)</td></tr><tr><td>67/68</td><td>DHCP server/client</td><td>UDP</td></tr>"+
    "<tr><td>69</td><td>TFTP</td><td>UDP</td></tr><tr><td>80</td><td>HTTP</td><td>TCP</td></tr>"+
    "<tr><td>123</td><td>NTP</td><td>UDP</td></tr><tr><td>161/162</td><td>SNMP / traps</td><td>UDP</td></tr>"+
    "<tr><td>443</td><td>HTTPS</td><td>TCP</td></tr><tr><td>514</td><td>Syslog</td><td>UDP</td></tr></table>" },
  "domains": { t:"Collision and broadcast domains", obj:"F", b:
    "<p><b>Every switch port is its own collision domain.</b> A hub puts all its ports in one.</p>"+
    "<p><b>Routers separate broadcast domains.</b> A switch forwards broadcasts out every port in the same VLAN, so one VLAN = one broadcast domain.</p>"+
    "<p><b>Switches</b> forward by destination <b>MAC</b> (Layer 2). <b>Routers</b> forward by destination <b>IP</b> (Layer 3).</p>" },
  "cables": { t:"Cable types", obj:"1.1", b:
    "<p><b>Straight-through</b>: unlike devices, e.g. PC to switch, router to switch.</p>"+
    "<p><b>Crossover</b>: like devices, e.g. switch to switch, PC to PC, router to router (also PC to router, which counts as \"like\" because both transmit on the same pins).</p>"+
    "<p><b>Rollover / console</b>: your laptop to the device's console port for CLI access.</p>"+
    "<p><b>Auto-MDIX</b>, on by default on modern Cisco switches, fixes the wrong copper cable for you. Exam questions often say \"without Auto-MDIX\" to test the rule.</p>"+
    "<p>Copper UTP (Cat5e/6) Ethernet: <b>100 m</b> max per segment.</p>" },
  "fiber": { t:"Fiber basics", obj:"1.1", b:
    "<p><b>Single-mode (SMF)</b>: tiny core (~9 µm), laser, long distances (km). Usually yellow jacket.</p>"+
    "<p><b>Multimode (MMF)</b>: larger core (50/62.5 µm), LED or VCSEL, shorter runs (up to a few hundred metres). Usually orange or aqua.</p>"+
    "<p>Fiber is immune to EMI. Low <b>receive power (dBm)</b> points to dirty or damaged connectors, tight bends, too much distance, or the wrong fiber type for the optic.</p>" },
  "duplex": { t:"Duplex and speed mismatch", obj:"1.1", b:
    "<p>If one end is <b>full duplex</b> and the other is <b>half duplex</b>, the link comes up but performs badly.</p>"+
    "<p>The <b>half-duplex</b> side reports <b>late collisions</b> (it thinks the other end is talking over it). The <b>full-duplex</b> side reports <b>runts and FCS/CRC errors</b> from frames the half side cut short.</p>"+
    "<p>Common cause: one end hard-coded (<code>duplex full</code>) and the other left on auto. Autonegotiation then fails and falls back to half duplex on 10/100.</p>"+
    "<p>A <b>speed</b> mismatch is different: the link normally doesn't come up at all.</p>"+
    "<p>Fix: set both ends the same, or both to auto. Commands: <code>speed</code>, <code>duplex</code>.</p>" },
  "ifstatus": { t:"Reading interface status", obj:"1.1", b:
    "<table><tr><th>Status / Protocol</th><th>Meaning</th></tr>"+
    "<tr><td>up / up</td><td>Working</td></tr>"+
    "<tr><td>administratively down / down</td><td><code>shutdown</code> is configured. Fix with <code>no shutdown</code></td></tr>"+
    "<tr><td>down / down</td><td>Layer 1: cable, other end shut, speed mismatch</td></tr>"+
    "<tr><td>up / down</td><td>Layer 2: Layer 1 is fine but the data link isn't (e.g. encapsulation or keepalive problem on serial links)</td></tr></table>"+
    "<p>Use <code>show interfaces</code> for counters, <code>show ip interface brief</code> for a quick status list, and <code>show interfaces status</code> on switches.</p>" },
  "iferrors": { t:"Interface error counters", obj:"1.1", b:
    "<p><b>Runts</b>: frames under 64 bytes. <b>Giants</b>: frames over the max size (often an MTU mismatch).</p>"+
    "<p><b>CRC / FCS</b>: the frame's checksum failed. Physical damage, EMI, a bad cable, or the full side of a duplex mismatch.</p>"+
    "<p><b>Collisions</b> are normal only on half duplex. <b>Late collisions</b> (after the first 64 bytes) point to a duplex mismatch or a cable over length.</p>"+
    "<p><b>Input errors</b> is the total of runts, giants, CRC and others.</p>" },
  "rfc1918": { t:"Private and special IPv4 ranges", obj:"1.3", b:
    "<p><b>RFC 1918 private</b>, not routed on the internet and need NAT to get out:</p>"+
    "<p><code>10.0.0.0/8</code> → 10.0.0.0 to 10.255.255.255<br><code>172.16.0.0/12</code> → 172.16.0.0 to <b>172.31</b>.255.255<br><code>192.168.0.0/16</code> → 192.168.0.0 to 192.168.255.255</p>"+
    "<p><b>127.0.0.0/8</b>: loopback, tests the host's own TCP/IP stack.<br><b>169.254.0.0/16</b>: APIPA (link-local), which a host gives itself when DHCP fails.</p>" },
  "masks": { t:"Masks and prefixes", obj:"1.3", b:
    "<p>The prefix is the number of 1 bits in the mask. Learn the eight octet values:</p>"+
    "<table><tr><th>Bits</th><th>Octet</th><th>Block</th></tr>"+
    "<tr><td>1</td><td>128</td><td>128</td></tr><tr><td>2</td><td>192</td><td>64</td></tr><tr><td>3</td><td>224</td><td>32</td></tr>"+
    "<tr><td>4</td><td>240</td><td>16</td></tr><tr><td>5</td><td>248</td><td>8</td></tr><tr><td>6</td><td>252</td><td>4</td></tr>"+
    "<tr><td>7</td><td>254</td><td>2</td></tr><tr><td>8</td><td>255</td><td>1</td></tr></table>"+
    "<p>So /26 = 255.255.255.<b>192</b>, /20 = 255.255.<b>240</b>.0.</p>"+
    "<p>Usable hosts = <b>2<sup>host bits</sup> − 2</b>. /27 has 5 host bits → 32 − 2 = <b>30</b>. (/31 is a special case: 2 usable on point-to-point links.)</p>" },
  "blocksize": { t:"The block size method", obj:"1.3", b:
    "<p>1. Find the <b>interesting octet</b>, the one where the mask isn't 255 or 0.</p>"+
    "<p>2. <b>Block size</b> = 256 − mask value in that octet. For /27, 256 − 224 = <b>32</b>.</p>"+
    "<p>3. Subnets start at multiples of the block: 0, 32, 64, 96…</p>"+
    "<p>4. The multiple at or below your address is the <b>network</b>. The next multiple minus 1 is the <b>broadcast</b>.</p>"+
    "<p>Example: 192.168.5.77/27 → block 32 → 64 ≤ 77 < 96. Network <b>.64</b>, first host <b>.65</b>, last host <b>.94</b>, broadcast <b>.95</b>.</p>"+
    "<p>Octets to the right of the interesting one are 0 for the network and 255 for the broadcast.</p>" },
  "hostcfg": { t:"Troubleshooting a host's IPv4 config", obj:"1.3", b:
    "<p>Check these four things in order:</p>"+
    "<p>1. <b>IP and mask</b>: is the address valid, not the network or broadcast, and in the right subnet?<br>"+
    "2. <b>Default gateway</b>: is it <i>in the same subnet</i> as the host? If not, the host can't reach anything off-subnet.<br>"+
    "3. <b>Mask matches</b> the rest of the LAN: a wrong mask makes local hosts look remote, or the reverse.<br>"+
    "4. <b>DNS server</b> is set, if names fail but IPs work.</p>"+
    "<p>A <b>169.254.x.x</b> address means DHCP failed.</p>" },
  "v6format": { t:"IPv6 format and compression", obj:"1.4", b:
    "<p>128 bits, written as 8 groups (hextets) of 4 hex digits.</p>"+
    "<p><b>Rule 1</b>: drop leading zeros in any hextet (<code>0db8 → db8</code>, <code>0000 → 0</code>).</p>"+
    "<p><b>Rule 2</b>: replace <b>one</b> run of consecutive all-zero hextets with <code>::</code>. Only once per address, or it's ambiguous. If two runs are equally long, compress the first. A single zero hextet is written <code>0</code>, not <code>::</code>.</p>"+
    "<p><code>2001:0db8:0000:0000:0000:ff00:0042:8329</code> → <code>2001:db8::ff00:42:8329</code></p>"+
    "<p>LAN subnets are normally <b>/64</b>: 64 bits of prefix, 64 bits of interface ID.</p>" },
  "v6types": { t:"IPv6 address types", obj:"1.4", b:
    "<table><tr><th>Type</th><th>Prefix</th><th>Starts with</th></tr>"+
    "<tr><td>Global unicast</td><td>2000::/3</td><td>2 or 3</td></tr>"+
    "<tr><td>Unique local</td><td>FC00::/7</td><td>FC or FD (FD in practice)</td></tr>"+
    "<tr><td>Link-local</td><td>FE80::/10</td><td>FE80</td></tr>"+
    "<tr><td>Multicast</td><td>FF00::/8</td><td>FF</td></tr>"+
    "<tr><td>Loopback</td><td>::1/128</td><td></td></tr>"+
    "<tr><td>Unspecified</td><td>::/128</td><td></td></tr></table>"+
    "<p><b>IPv6 has no broadcast.</b> Multicast does that job, e.g. FF02::1 is all nodes and FF02::2 is all routers.</p>" },
  "eui64": { t:"Modified EUI-64", obj:"1.4", b:
    "<p>Builds a 64-bit interface ID from a 48-bit MAC:</p>"+
    "<p>1. Split the MAC in half: <code>00:1A:2B</code> | <code>3C:4D:5E</code><br>"+
    "2. Insert <code>FFFE</code> in the middle: <code>001A:2BFF:FE3C:4D5E</code><br>"+
    "3. <b>Flip the 7th bit</b> of the first byte (the U/L bit). 00 → <b>02</b>. Quick rule for the second hex digit: 0↔2, 4↔6, 8↔A, C↔E (and 1↔3, 5↔7, 9↔B, D↔F).</p>"+
    "<p>Result: <code>021A:2BFF:FE3C:4D5E</code>. Put the /64 prefix in front.</p>"+
    "<p>IOS: <code>ipv6 address 2001:db8:1:1::/64 eui-64</code></p>" },
  "slaac": { t:"SLAAC and router advertisements", obj:"1.4", b:
    "<p>Every IPv6 interface makes a <b>link-local</b> address (FE80::) on its own. No router needed.</p>"+
    "<p>To get a <b>global</b> address with SLAAC, the host needs a <b>Router Advertisement (RA)</b> carrying the /64 prefix. It then builds its own interface ID (EUI-64 or random).</p>"+
    "<p>A Cisco router only sends RAs and routes IPv6 once <code>ipv6 unicast-routing</code> is enabled in global config. If hosts have only link-local addresses, check that first.</p>" },

  /* ---------- 1.1 extras ---------- */
  "pinout": { t:"Pin-outs: T568A, T568B and cable types", obj:"1.1", b:
    "<p>Two wiring standards exist for RJ-45: <b>T568A</b> and <b>T568B</b>. They swap the green and orange pairs.</p>"+
    "<p><b>Straight-through</b>: the same standard on both ends (B–B or A–A). <b>Crossover</b>: A on one end, B on the other. <b>Rollover</b>: every pin reversed (1↔8, 2↔7…), used for console.</p>"+
    "<p>10BASE-T and 100BASE-TX use only <b>pins 1, 2, 3 and 6</b> (two pairs). <b>1000BASE-T and faster use all four pairs.</b> A single bad pair can drop gigabit to 100 Mbps or stop the link coming up.</p>" },
  "optics": { t:"Optics and cable reach", obj:"1.1", b:
    "<table><tr><th>Standard</th><th>Medium</th><th>Typical reach</th></tr>"+
    "<tr><td>1000BASE-SX</td><td>Multimode, 850 nm</td><td>~550 m</td></tr>"+
    "<tr><td>1000BASE-LX</td><td>Single-mode, 1310 nm</td><td>~5–10 km</td></tr>"+
    "<tr><td>10GBASE-SR</td><td>Multimode, 850 nm</td><td>~300–400 m</td></tr>"+
    "<tr><td>10GBASE-LR</td><td>Single-mode, 1310 nm</td><td>10 km</td></tr>"+
    "<tr><td>10GBASE-T</td><td>Cat6a copper</td><td>100 m (Cat6 only ~55 m)</td></tr></table>"+
    "<p>Both ends of a fiber link need <b>matching optics</b>: the same wavelength and fiber type. SR on one end and LR on the other won't link.</p>" },

  /* ---------- 1.4 extras ---------- */
  "v6dhcp": { t:"IPv6 assignment: SLAAC, DHCPv6 and NDP", obj:"1.4", b:
    "<p>Router Advertisement flags tell hosts how to get addresses:</p>"+
    "<table><tr><th>RA flags</th><th>Result</th></tr>"+
    "<tr><td>M=0, O=0</td><td><b>SLAAC only</b> (address from the prefix, DNS via RDNSS if sent)</td></tr>"+
    "<tr><td>M=0, O=1</td><td><b>SLAAC + stateless DHCPv6</b>: address from SLAAC, DNS and other options from DHCPv6</td></tr>"+
    "<tr><td>M=1</td><td><b>Stateful DHCPv6</b>: the address itself comes from a DHCPv6 server</td></tr></table>"+
    "<p><b>NDP</b> (ICMPv6) replaces ARP: Neighbor Solicitation and Advertisement resolve MACs, and Router Solicitation and Advertisement find routers. <b>DAD</b> (Duplicate Address Detection) checks a new address is unused before the host uses it.</p>"+
    "<p>Hosts use the router's <b>link-local</b> address as their default gateway.</p>"+
    "<p>Prefix sizing: a /48 holds 2<sup>16</sup> = 65,536 /64s, and a /56 holds 256.</p>" },

  /* ---------- 1.7 DHCP ---------- */
  "dora": { t:"How DHCP works (DORA)", obj:"1.7", b:
    "<p><b>D</b>iscover: the client broadcasts, looking for any server.<br><b>O</b>ffer: the server proposes an address.<br><b>R</b>equest: the client broadcasts that it accepts one offer, which also tells any other servers no.<br><b>A</b>cknowledge: the server confirms, and the lease starts.</p>"+
    "<p>UDP <b>67</b> is the server, UDP <b>68</b> is the client. The client has no IP yet, so it sends from 0.0.0.0 to 255.255.255.255.</p>"+
    "<p>Clients try to renew at 50% of the lease time.</p>" },
  "dhcpios": { t:"Building a DHCP server in IOS", obj:"1.7", b:
    "<p><code>ip dhcp excluded-address 192.168.10.1 192.168.10.10</code> (global config, keeps statics and the gateway out of the pool)</p>"+
    "<p><code>ip dhcp pool LAN</code><br><code> network 192.168.10.0 255.255.255.0</code><br><code> default-router 192.168.10.1</code><br><code> dns-server 8.8.8.8</code><br><code> domain-name example.local</code><br><code> lease 7</code> (days)</p>"+
    "<p>The router serves requests arriving on an interface whose subnet matches a pool's <code>network</code>.</p>"+
    "<p>A router can also be a DHCP <b>client</b>: <code>ip address dhcp</code> on the interface.</p>"+
    "<p>Verify with <code>show ip dhcp binding</code>, <code>show ip dhcp pool</code> and <code>show ip dhcp conflict</code>.</p>" },
  "relay": { t:"DHCP relay (ip helper-address)", obj:"1.7", b:
    "<p>Discover is a <b>broadcast</b>, and routers don't forward broadcasts. If the server is on another subnet, the router needs to relay.</p>"+
    "<p>Put <code>ip helper-address &lt;server IP&gt;</code> on the router interface <b>facing the clients</b>, which is their default gateway interface.</p>"+
    "<p>The relay turns the broadcast into a unicast to the server and fills in <b>giaddr</b> with the receiving interface's IP. The server uses giaddr to choose the right pool and to send the reply back.</p>"+
    "<p>The server must have a <b>route back</b> to the giaddr subnet.</p>" },
  "dhcpfix": { t:"Troubleshooting DHCP", obj:"1.7", b:
    "<p><b>Clients get 169.254.x.x</b>: no server reached. Check the VLAN, <code>ip helper-address</code>, that the pool network matches the subnet, the server's route back, and whether the pool is exhausted.</p>"+
    "<p><b>Clients get an address but can't leave the subnet</b>: <code>default-router</code> is missing or wrong in the pool.</p>"+
    "<p><b>Names don't resolve</b>: <code>dns-server</code> is missing.</p>"+
    "<p><b>Addresses in show ip dhcp conflict</b>: the server pinged an address before offering it and something answered, so another device is using it, often a static that wasn't excluded.</p>"+
    "<p>Use <code>show ip dhcp server statistics</code> and <code>debug ip dhcp server events</code> to watch it work.</p>" },

  /* ---------- 1.2 Virtualization ---------- */
  "hyper": { t:"Hypervisors and VMs", obj:"1.2", b:
    "<p>A <b>hypervisor</b> shares one physical server's CPU, memory, storage and NICs between many <b>virtual machines</b>. Each VM runs its own full guest OS.</p>"+
    "<p><b>Type 1 (bare-metal)</b> runs straight on the hardware: VMware ESXi, Microsoft Hyper-V, KVM. Used in data centres.</p>"+
    "<p><b>Type 2 (hosted)</b> runs as an app on a normal OS: VirtualBox, VMware Workstation. Used on desktops and labs.</p>"+
    "<p>The benefits: consolidation (fewer servers, less power and space), isolation between VMs, quick provisioning from templates, and <b>live migration</b> of running VMs between hosts.</p>" },
  "containers": { t:"Containers vs VMs", obj:"1.2", b:
    "<p>A <b>container</b> packages an app with its libraries and settings, but <b>shares the host OS kernel</b>. There's no guest OS to boot, so containers are small and start in seconds.</p>"+
    "<p>A <b>container image</b> is the read-only template that containers start from. <b>Docker</b> (or containerd) runs them, and <b>Kubernetes</b> orchestrates them across many hosts.</p>"+
    "<table><tr><th></th><th>VM</th><th>Container</th></tr>"+
    "<tr><td>Own OS kernel</td><td>Yes</td><td>No, shares the host's</td></tr>"+
    "<tr><td>Size</td><td>GBs</td><td>MBs</td></tr>"+
    "<tr><td>Start time</td><td>Minutes</td><td>Seconds</td></tr>"+
    "<tr><td>Isolation</td><td>Strong</td><td>Process-level</td></tr></table>" },
  "vswitch": { t:"Virtual switching", obj:"1.2", b:
    "<p>VMs have <b>virtual NICs</b> with MAC addresses generated by the hypervisor. They plug into a <b>virtual switch</b> inside the hypervisor.</p>"+
    "<p>VM-to-VM traffic on the same host and VLAN is switched in software and never leaves the server.</p>"+
    "<p>The vSwitch uses the physical NICs as uplinks. When VMs sit in several VLANs, the physical switch port connected to the host must be an <b>802.1Q trunk</b> carrying those VLANs.</p>" },

  /* ---------- 1.5 Wireless ---------- */
  "bands": { t:"Wi-Fi bands and channels", obj:"1.5", b:
    "<p><b>2.4 GHz</b>: longest range and best wall penetration, but crowded. 20 MHz channels sit 5 MHz apart, so only <b>1, 6 and 11</b> don't overlap.</p>"+
    "<p><b>5 GHz</b>: many non-overlapping 20 MHz channels, shorter range. Channels can be <b>bonded</b> to 40/80/160 MHz for speed. <b>DFS</b> channels must move if radar is detected.</p>"+
    "<p><b>6 GHz</b> (Wi-Fi 6E and 7): lots of clean spectrum, shortest range, <b>WPA3 or OWE required</b>.</p>"+
    "<table><tr><th>Standard</th><th>Band</th></tr><tr><td>802.11b / g</td><td>2.4 GHz</td></tr><tr><td>802.11a</td><td>5 GHz</td></tr>"+
    "<tr><td>802.11n (Wi-Fi 4)</td><td>2.4 + 5</td></tr><tr><td>802.11ac (Wi-Fi 5)</td><td>5 GHz</td></tr><tr><td>802.11ax (Wi-Fi 6 / 6E)</td><td>2.4 + 5 (+ 6 for 6E)</td></tr><tr><td>802.11be (Wi-Fi 7)</td><td>2.4 + 5 + 6</td></tr></table>" },
  "rfbehave": { t:"How RF behaves", obj:"1.5", b:
    "<p><b>Absorption</b>: material soaks up the signal. Water, people and concrete are the worst.<br>"+
    "<b>Reflection</b>: the signal bounces off metal or glass, causing multipath.<br>"+
    "<b>Refraction</b>: the signal bends as it passes between materials of different density.<br>"+
    "<b>Scattering</b>: the signal breaks up off rough surfaces, dust or foliage.<br>"+
    "<b>Diffraction</b>: the signal bends around an obstacle, leaving an RF shadow behind it.</p>"+
    "<p>Higher frequency means a <b>shorter wavelength</b>, more attenuation and less range. That's why 5 and 6 GHz cover smaller cells than 2.4 GHz.</p>"+
    "<p>Wi-Fi is half-duplex and shares the air using <b>CSMA/CA</b>, avoiding collisions because radios can't detect them while transmitting.</p>" },
  "rfmath": { t:"dBm, RSSI and SNR", obj:"1.5", b:
    "<p><b>dBm</b> is power relative to 1 mW: 0 dBm = 1 mW, 10 dBm = 10 mW, 20 dBm = 100 mW.</p>"+
    "<p>Rules of thumb: <b>+3 dB ≈ double</b>, <b>−3 dB ≈ half</b>, <b>+10 dB = ×10</b>, <b>−10 dB = ÷10</b>.</p>"+
    "<p><b>RSSI</b> is received signal strength, always negative. Closer to 0 is stronger: −50 dBm is excellent, −67 dBm is a common target for voice, −80 dBm is weak.</p>"+
    "<p><b>SNR</b> = signal − noise floor. Signal −65 and noise −90 gives <b>25 dB</b>. Higher is better: 20 dB or more for data, 25 dB or more for voice.</p>" },
  "interfere": { t:"Causes of interference", obj:"1.5", b:
    "<p><b>Co-channel interference (CCI)</b>: nearby APs on the <i>same</i> channel. They hear each other and have to take turns, so capacity drops.</p>"+
    "<p><b>Adjacent-channel interference (ACI)</b>: <i>overlapping</i> channels such as 1 and 3 in 2.4 GHz. That's worse than CCI because it shows up as noise and corruption.</p>"+
    "<p><b>Non-Wi-Fi sources</b>: microwave ovens, Bluetooth, cordless phones, baby monitors and wireless cameras in 2.4 GHz. Radar affects 5 GHz DFS channels.</p>"+
    "<p><b>Physical</b>: metal shelving, lift shafts, concrete, water and crowds.</p>"+
    "<p>Fixes: a proper channel plan (1/6/11), lower AP power, 5/6 GHz, narrower channels, and removing or moving the source.</p>" },
  "wifiterms": { t:"Wi-Fi building blocks", obj:"1.5", b:
    "<p><b>SSID</b>: the network name. <b>BSSID</b>: the MAC address of the AP radio serving that SSID.</p>"+
    "<p><b>BSS</b>: one AP and its clients. <b>ESS</b>: several APs sharing an SSID so clients can roam. <b>IBSS</b>: ad hoc, device to device with no AP.</p>"+
    "<p>Clients join with probe → authentication → association.</p>" },
  "wifisec": { t:"Wi-Fi security generations", obj:"1.5", b:
    "<table><tr><th>Protocol</th><th>Encryption</th><th>Notes</th></tr>"+
    "<tr><td>WEP</td><td>RC4</td><td>Broken, cracked in minutes</td></tr>"+
    "<tr><td>WPA</td><td>TKIP (RC4)</td><td>Stop-gap fix, now deprecated</td></tr>"+
    "<tr><td>WPA2</td><td>AES-CCMP</td><td>PSK is open to offline dictionary attacks</td></tr>"+
    "<tr><td>WPA3</td><td>AES-CCMP / GCMP</td><td>SAE, mandatory PMF, forward secrecy</td></tr></table>"+
    "<p><b>Personal</b> uses one shared passphrase (PSK in WPA2, <b>SAE</b> in WPA3). <b>Enterprise</b> uses 802.1X with a RADIUS server, so each user has their own credentials. WPA3-Enterprise adds a 192-bit mode.</p>"+
    "<p><b>OWE (Enhanced Open)</b> encrypts open guest networks with no password. <b>PMF</b> (802.11w) blocks spoofed deauthentication frames.</p>"+
    "<p>Both sides then run the <b>4-way handshake</b> to prove they hold the key and to derive fresh session keys.</p>" },
  "dot1x": { t:"802.1X and EAP", obj:"1.5", b:
    "<p><b>Supplicant</b>: the client device. <b>Authenticator</b>: the AP or WLC, which relays EAP. <b>Authentication server</b>: RADIUS (e.g. Cisco ISE).</p>"+
    "<table><tr><th>EAP method</th><th>Credentials</th></tr>"+
    "<tr><td>EAP-TLS</td><td>Certificates on <b>both</b> client and server (strongest)</td></tr>"+
    "<tr><td>PEAP</td><td>Server certificate builds a TLS tunnel, then username and password (MSCHAPv2) inside it</td></tr>"+
    "<tr><td>EAP-FAST</td><td>Cisco, uses a PAC instead of a server certificate</td></tr>"+
    "<tr><td>LEAP</td><td>Old Cisco method, weak, don't use</td></tr></table>"+
    "<p>If a client rejects the RADIUS server's certificate, authentication fails before credentials are even sent.</p>" },

  /* ---------- 1.6 Clients ---------- */
  "clientcmds": { t:"Client commands by OS", obj:"1.6", b:
    "<table><tr><th>Task</th><th>Windows</th><th>macOS</th><th>Linux</th></tr>"+
    "<tr><td>IP config</td><td>ipconfig /all</td><td>ifconfig, networksetup -getinfo Wi-Fi</td><td>ip addr</td></tr>"+
    "<tr><td>Renew DHCP</td><td>ipconfig /release then /renew</td><td>sudo ipconfig set en0 DHCP</td><td>sudo dhclient -r then sudo dhclient</td></tr>"+
    "<tr><td>Routes</td><td>route print</td><td>netstat -rn</td><td>ip route</td></tr>"+
    "<tr><td>Trace</td><td>tracert</td><td>traceroute</td><td>traceroute</td></tr>"+
    "<tr><td>DNS</td><td>nslookup</td><td>nslookup, dig</td><td>dig, nslookup</td></tr>"+
    "<tr><td>ARP / neighbours</td><td>arp -a</td><td>arp -a</td><td>ip neigh</td></tr>"+
    "<tr><td>Wi-Fi details</td><td>netsh wlan show interfaces</td><td>Option-click the Wi-Fi icon</td><td>nmcli dev wifi, iw dev wlan0 link</td></tr></table>"+
    "<p>Clear the DNS cache: <code>ipconfig /flushdns</code> (Windows). Linux keeps DNS servers in <code>/etc/resolv.conf</code>.</p>" },
  "clientflow": { t:"Troubleshooting a client, bottom up", obj:"1.6", b:
    "<p>1. <b>Link</b>: is the cable plugged in, or is Wi-Fi associated? \"Media disconnected\" means Layer 1.<br>"+
    "2. <b>IP settings</b>: valid address, mask and gateway? 169.254.x.x means DHCP failed.<br>"+
    "3. <b>Ping the gateway</b>: proves the local LAN works.<br>"+
    "4. <b>Ping a remote IP</b> (e.g. 8.8.8.8): proves routing and NAT.<br>"+
    "5. <b>Resolve a name</b>: proves DNS.</p>"+
    "<p>Where it first fails tells you where to look. A gateway outside the host's subnet, or a wrong mask, breaks step 3 or 4 even though the address looks fine.</p>" },
  "clientwifi": { t:"Wi-Fi client faults", obj:"1.6", b:
    "<p><b>Can't join the SSID</b>: wrong passphrase, a security mismatch (e.g. a WPA3-only SSID and a client that only does WPA2), an old driver, or a 6 GHz SSID on a client without 6 GHz.</p>"+
    "<p><b>Enterprise fails at \"validating certificate\"</b>: the client doesn't trust the RADIUS server's certificate, or the username or password is wrong.</p>"+
    "<p><b>Connected but no IP</b>: DHCP problem, or the SSID is mapped to the wrong VLAN.</p>"+
    "<p><b>Connected but slow or dropping</b>: weak RSSI, low SNR, interference, or sticky roaming. Check the signal with the OS's Wi-Fi details.</p>" }
},

/* Flashcards: quick recall, spaced repetition. */
flash: [
  { id:"f1", obj:"F", f:"OSI layer 3 name and PDU", b:"Network · Packet" },
  { id:"f2", obj:"F", f:"OSI layer 2 name and PDU", b:"Data Link · Frame" },
  { id:"f3", obj:"F", f:"OSI layer 4 name and PDU", b:"Transport · Segment" },
  { id:"f4", obj:"F", f:"TCP three-way handshake", b:"SYN → SYN-ACK → ACK" },
  { id:"f5", obj:"F", f:"SSH port", b:"TCP 22" },
  { id:"f6", obj:"F", f:"DHCP ports", b:"UDP 67 (server), 68 (client)" },
  { id:"f7", obj:"F", f:"Syslog and SNMP ports", b:"Syslog UDP 514 · SNMP UDP 161 (traps 162)" },
  { id:"f8", obj:"1.1", f:"Max UTP copper Ethernet segment", b:"100 metres" },
  { id:"f9", obj:"1.1", f:"Duplex mismatch: which side logs late collisions?", b:"The half-duplex side. The full-duplex side logs runts and CRC errors." },
  { id:"f10", obj:"1.1", f:"Interface \"administratively down\"", b:"shutdown is configured. Fix with no shutdown." },
  { id:"f11", obj:"1.1", f:"Single-mode vs multimode fiber", b:"SMF: small core, laser, km. MMF: bigger core, LED/VCSEL, hundreds of metres." },
  { id:"f12", obj:"1.3", f:"RFC 1918 private ranges", b:"10.0.0.0/8 · 172.16.0.0/12 · 192.168.0.0/16" },
  { id:"f13", obj:"1.3", f:"169.254.x.x on a host means…", b:"APIPA. DHCP failed." },
  { id:"f14", obj:"1.3", f:"/27 mask and usable hosts", b:"255.255.255.224 · 30 hosts" },
  { id:"f15", obj:"1.3", f:"/30 mask and usable hosts", b:"255.255.255.252 · 2 hosts" },
  { id:"f16", obj:"1.3", f:"Block size of /21", b:"8 in the third octet (256 − 248)" },
  { id:"f17", obj:"1.4", f:"Link-local IPv6 prefix", b:"FE80::/10" },
  { id:"f18", obj:"1.4", f:"Global unicast IPv6 range", b:"2000::/3 (starts with 2 or 3)" },
  { id:"f19", obj:"1.4", f:"Command so a router routes IPv6 and sends RAs", b:"ipv6 unicast-routing" },
  { id:"f20", obj:"1.4", f:"EUI-64: what's inserted and what's flipped?", b:"FFFE in the middle, flip the 7th bit of the first byte" },
  { id:"f21", obj:"1.4", f:"Unique local IPv6 prefix", b:"FC00::/7 (FD00::/8 in practice)" },
  { id:"f22", obj:"1.1", f:"Straight-through vs crossover wiring", b:"Straight: same standard both ends (B–B). Crossover: A one end, B the other." },
  { id:"f23", obj:"1.1", f:"Pins used by 10/100 Ethernet", b:"1, 2, 3 and 6. Gigabit uses all four pairs." },
  { id:"f24", obj:"1.1", f:"10GBASE-T over Cat6 vs Cat6a", b:"Cat6 about 55 m · Cat6a the full 100 m" },
  { id:"f25", obj:"1.1", f:"SR vs LR optics", b:"SR: multimode, short reach (850 nm). LR: single-mode, 10 km (1310 nm)." },
  { id:"f26", obj:"1.4", f:"RA flags: M=0, O=1", b:"SLAAC for the address + stateless DHCPv6 for DNS and options" },
  { id:"f27", obj:"1.4", f:"What replaces ARP in IPv6?", b:"NDP: Neighbor Solicitation and Neighbor Advertisement (ICMPv6)" },
  { id:"f28", obj:"1.4", f:"How many /64s in a /48?", b:"65,536 (2^16)" },
  { id:"f29", obj:"1.7", f:"DHCP message order", b:"Discover → Offer → Request → Acknowledge (DORA)" },
  { id:"f30", obj:"1.7", f:"Command to relay DHCP to another subnet", b:"ip helper-address <server-ip>, on the client-facing interface" },
  { id:"f31", obj:"1.7", f:"Keep addresses out of an IOS DHCP pool", b:"ip dhcp excluded-address <first> <last> (global config)" },
  { id:"f32", obj:"1.7", f:"Show current DHCP leases on IOS", b:"show ip dhcp binding" },
  { id:"f33", obj:"1.7", f:"Clients get an IP but can't leave the subnet", b:"default-router is missing or wrong in the pool" },
  { id:"f34", obj:"1.2", f:"Type 1 vs Type 2 hypervisor", b:"Type 1: bare-metal (ESXi, Hyper-V, KVM). Type 2: runs on a host OS (VirtualBox, Workstation)." },
  { id:"f35", obj:"1.2", f:"Key difference: container vs VM", b:"Containers share the host kernel. A VM runs its own full guest OS." },
  { id:"f36", obj:"1.2", f:"Switch port to a host with VMs in several VLANs", b:"802.1Q trunk" },
  { id:"f37", obj:"1.5", f:"Non-overlapping 2.4 GHz channels", b:"1, 6 and 11" },
  { id:"f38", obj:"1.5", f:"+3 dB and +10 dB mean…", b:"+3 dB ≈ double power · +10 dB = 10× power" },
  { id:"f39", obj:"1.5", f:"20 dBm in milliwatts", b:"100 mW" },
  { id:"f40", obj:"1.5", f:"SNR formula", b:"Signal − noise floor (e.g. −65 − (−90) = 25 dB)" },
  { id:"f41", obj:"1.5", f:"Co-channel vs adjacent-channel interference", b:"Co-channel: same channel, APs take turns. Adjacent: overlapping channels, shows as noise." },
  { id:"f42", obj:"1.5", f:"WPA3-Personal replaces PSK with…", b:"SAE (Simultaneous Authentication of Equals)" },
  { id:"f43", obj:"1.5", f:"WPA2 encryption", b:"AES-CCMP" },
  { id:"f44", obj:"1.5", f:"802.1X roles", b:"Supplicant (client) · Authenticator (AP/WLC) · Authentication server (RADIUS)" },
  { id:"f45", obj:"1.5", f:"EAP method with certs on both sides", b:"EAP-TLS" },
  { id:"f46", obj:"1.5", f:"Encrypted open guest Wi-Fi without a password", b:"OWE (Enhanced Open)" },
  { id:"f47", obj:"1.6", f:"Windows: show full IP config", b:"ipconfig /all" },
  { id:"f48", obj:"1.6", f:"Linux: show addresses / routes", b:"ip addr · ip route" },
  { id:"f49", obj:"1.6", f:"Windows: show current Wi-Fi details", b:"netsh wlan show interfaces" },
  { id:"f50", obj:"1.6", f:"Pings IPs fine but names fail", b:"DNS: check the DNS server setting (/etc/resolv.conf on Linux)" }
],

questions: [
/* ---------- How Networks Talk (foundations) ---------- */
{ id:"m1", skill:"s-models", obj:"F", type:"mcq", card:"osi", sim:"osi-layer",
  q:"Which OSI layer handles logical addressing and path selection between networks?",
  opts:["Data Link","Network","Transport","Session"], ans:1,
  why:"Layer 3 (Network) uses IP addresses to pick a path across networks. Routers work here.",
  whyOpt:{0:"Data Link (L2) uses MAC addresses and only delivers within the local network.",2:"Transport (L4) handles ports and reliability between applications, not paths."} },
{ id:"m2", skill:"s-models", obj:"F", type:"order", card:"osi", sim:"osi-order",
  q:"Put the OSI layers in order, from Layer 1 up to Layer 7.",
  items:["Physical","Data Link","Network","Transport","Session","Presentation","Application"],
  why:"Please Do Not Throw Sausage Pizza Away: Physical, Data Link, Network, Transport, Session, Presentation, Application." },
{ id:"m3", skill:"s-models", obj:"F", type:"match", card:"osi", sim:"osi-pdu",
  q:"Match each layer to its PDU name.",
  pairs:[["Transport","Segment"],["Network","Packet"],["Data Link","Frame"],["Physical","Bits"]],
  why:"Data is wrapped going down: segment (L4) → packet (L3) → frame (L2) → bits (L1)." },
{ id:"m4", skill:"s-models", obj:"F", type:"mcq", card:"domains", sim:"fwd",
  q:"A Layer 2 switch decides which port to send a frame out of based on the…",
  opts:["Source MAC address","Destination MAC address","Destination IP address","Source IP address"], ans:1,
  why:"Switches look up the <b>destination MAC</b> in the MAC address table. They <i>learn</i> from the source MAC.",
  whyOpt:{0:"The source MAC is used to learn which port a device is on, not to forward.",2:"IP addresses are Layer 3. Routers forward on them, switches don't."} },
{ id:"m5", skill:"s-models", obj:"F", type:"mcq", card:"domains", sim:"fwd",
  q:"A router receives a packet. Which field does it use to choose where to forward it?",
  opts:["Destination MAC address","Source IP address","Destination IP address","Destination port number"], ans:2,
  why:"Routers match the <b>destination IP</b> against the routing table (longest prefix match). The frame's MAC addresses are rewritten at each hop." },
{ id:"m6", skill:"s-models", obj:"F", type:"multi", card:"tcpudp", sim:"tcp",
  q:"Which two are characteristics of TCP? (Choose two.)",
  opts:["Uses a three-way handshake before sending data","Has a smaller header than UDP","Retransmits lost segments","Has no sequence numbers","Is used for DNS queries by default"], ans:[0,2],
  why:"TCP is connection-oriented (handshake) and reliable (sequence numbers, acks, retransmission).",
  whyOpt:{1:"TCP's header is 20+ bytes. UDP's is 8 bytes.",3:"TCP uses sequence numbers to order data and detect loss.",4:"DNS queries normally use UDP 53. TCP is used for large responses and zone transfers."} },
{ id:"m7", skill:"s-models", obj:"F", type:"mcq", card:"ports", sim:"udp-app",
  q:"Which of these protocols uses UDP?",
  opts:["HTTPS","SSH","TFTP","SMTP"], ans:2,
  why:"TFTP uses UDP 69. HTTPS (443), SSH (22) and SMTP (25) all use TCP." },
{ id:"m8", skill:"s-models", obj:"F", type:"match", card:"ports", sim:"ports",
  q:"Match the protocol to its well-known port.",
  pairs:[["SSH","22"],["Telnet","23"],["DNS","53"],["HTTPS","443"]],
  why:"Worth memorising for the exam: SSH 22, Telnet 23, DNS 53, HTTPS 443." },
{ id:"m9", skill:"s-models", obj:"F", type:"order", card:"tcpudp", sim:"tcp",
  q:"Put the TCP three-way handshake in order.",
  items:["SYN","SYN-ACK","ACK"],
  why:"The client sends SYN, the server answers SYN-ACK, and the client confirms with ACK." },
{ id:"m10", skill:"s-models", obj:"F", type:"mcq", card:"domains", sim:"domains",
  q:"Which device separates broadcast domains?",
  opts:["Hub","Layer 2 switch","Router","Repeater"], ans:2,
  why:"Routers don't forward broadcasts, so each router interface is its own broadcast domain. A switch floods broadcasts within a VLAN.",
  whyOpt:{1:"A switch separates <i>collision</i> domains (one per port), not broadcast domains."} },
{ id:"m11", skill:"s-models", obj:"F", type:"mcq", card:"domains", sim:"domains",
  q:"A 24-port switch has a device on every port, all in one VLAN. How many collision domains are there?",
  opts:["1","2","24","48"], ans:2,
  why:"Every switch port is its own collision domain, so 24. It's still <b>one</b> broadcast domain because there's one VLAN." },
{ id:"m12", skill:"s-models", obj:"F", type:"mcq", card:"osi", sim:"osi-layer",
  q:"OSI layers 5, 6 and 7 map to which TCP/IP model layer?",
  opts:["Transport","Internet","Application","Link"], ans:2,
  why:"TCP/IP's Application layer covers OSI Session, Presentation and Application." },
{ id:"m13", skill:"s-models", obj:"F", type:"mcq", card:"osi", sim:"osi-layer",
  q:"Port numbers that identify applications belong to which OSI layer?",
  opts:["Layer 2","Layer 3","Layer 4","Layer 7"], ans:2,
  why:"Port numbers live in the TCP/UDP header, which is Layer 4 (Transport)." },

/* ---------- Cables and Interfaces (1.1) ---------- */
{ id:"c1", skill:"s-cables", obj:"1.1", type:"mcq", card:"cables", sim:"cable-len",
  q:"What is the maximum segment length for 1000BASE-T Ethernet over Cat6 UTP?",
  opts:["50 m","100 m","185 m","500 m"], ans:1,
  why:"Twisted-pair Ethernet is limited to <b>100 m</b> per segment (90 m horizontal plus patch leads). Go longer and you get errors, or a link that won't come up." },
{ id:"c2", skill:"s-cables", obj:"1.1", type:"mcq", card:"cables", sim:"cable-type",
  q:"Auto-MDIX is disabled. Which cable connects two switches together?",
  opts:["Straight-through","Crossover","Rollover","Console"], ans:1,
  why:"Like devices (switch to switch) need a <b>crossover</b> cable when Auto-MDIX is off.",
  whyOpt:{0:"Straight-through is for unlike devices, such as PC to switch.",2:"Rollover is the console cable for CLI access."} },
{ id:"c3", skill:"s-cables", obj:"1.1", type:"mcq", card:"cables", sim:"cable-type",
  q:"Which cable connects a PC's NIC to a switch access port?",
  opts:["Straight-through","Crossover","Rollover","Serial DCE"], ans:0,
  why:"PC to switch is unlike devices, so <b>straight-through</b>." },
{ id:"c4", skill:"s-cables", obj:"1.1", type:"match", card:"fiber", sim:"media",
  q:"Match the media to its description.",
  pairs:[["Single-mode fiber","Small core, laser, kilometres"],["Multimode fiber","Larger core, shorter runs"],["Cat6 UTP","Copper, 100 m max"],["Rollover cable","Console CLI access"]],
  why:"SMF is for long distance, MMF for in-building runs, UTP for copper to 100 m, rollover for console." },
{ id:"c5", skill:"s-cables", obj:"1.1", type:"mcq", card:"duplex", sim:"duplex",
  q:"An interface shows a steadily rising count of <b>late collisions</b>. What is the most likely cause?",
  opts:["An MTU mismatch","A duplex mismatch","A VLAN mismatch","A wrong IP address"], ans:1,
  why:"Late collisions on a switched link nearly always mean a <b>duplex mismatch</b>, with this side running half duplex. (A cable over 100 m can also cause them.)",
  whyOpt:{0:"An MTU mismatch shows up as giants or drops, not collisions.",3:"IP addressing is Layer 3 and doesn't cause collisions."} },
{ id:"c6", skill:"s-cables", obj:"1.1", type:"mcq", card:"duplex", sim:"duplex",
  q:"SW1 is set to full duplex and R1 to half duplex on the same link. Which device logs <b>late collisions</b>?",
  opts:["SW1, the full-duplex side","R1, the half-duplex side","Both equally","Neither, the link stays down"], ans:1,
  why:"Only the half-duplex side detects collisions, and they arrive late. The full-duplex side sees runts and CRC errors instead.",
  whyOpt:{3:"A duplex mismatch still brings the link up. A <i>speed</i> mismatch is what normally keeps it down."} },
{ id:"c7", skill:"s-cables", obj:"1.1", type:"tap", card:"duplex", sim:"duplex",
  q:"Tap the link that most likely has a <b>duplex mismatch</b>.",
  diagram:{ w:340, h:250,
    nodes:[{id:"r1",type:"router",x:170,y:28,label:"R1"},{id:"sw1",type:"switch",x:50,y:132,label:"SW1"},{id:"sw2",type:"switch",x:290,y:132,label:"SW2"},{id:"pc1",type:"pc",x:50,y:218,label:"PC1"}],
    links:[{id:"A",a:"r1",b:"sw1",label:"A · late coll 0"},{id:"B",a:"r1",b:"sw2",label:"B · late coll 1,204"},{id:"C",a:"sw1",b:"pc1",label:"C · CRC 2"}] },
  ans:"B",
  why:"Link B is the one logging <b>late collisions</b>, the signature of a duplex mismatch. Two CRC errors on C is background noise." },
{ id:"c8", skill:"s-cables", obj:"1.1", type:"mcq", card:"iferrors", sim:"crc",
  q:"Both ends of a copper link are full duplex at 1 Gbps, but CRC errors keep climbing. What is the most likely cause?",
  opts:["Duplex mismatch","Damaged cable or electrical interference","Wrong VLAN","Spanning tree blocking"], ans:1,
  why:"With duplex settings matching, rising CRC errors point to the <b>physical layer</b>: a bad cable or connector, EMI, or a run over length." },
{ id:"c9", skill:"s-cables", obj:"1.1", type:"cli", card:"ifstatus", sim:"show-int",
  q:"Show detailed status and error counters (CRC, collisions, runts) for <b>all</b> interfaces.",
  prompt:"SW1#", ans:["show interfaces"],
  why:"<code>show interfaces</code> gives full counters. Add an interface name to narrow it down, e.g. <code>show interfaces g0/1</code>." },
{ id:"c10", skill:"s-cables", obj:"1.1", type:"cli", card:"duplex", sim:"duplex-cli",
  q:"Hard-code this interface to <b>full duplex</b>.",
  prompt:"SW1(config-if)#", ans:["duplex full"],
  why:"<code>duplex full</code>. Remember to set the other end to match." },
{ id:"c11", skill:"s-cables", obj:"1.1", type:"cli", card:"duplex", sim:"duplex-cli",
  q:"Hard-code this interface to <b>1000 Mbps</b>.",
  prompt:"SW1(config-if)#", ans:["speed 1000"],
  why:"<code>speed 1000</code>. Values are in Mbps: 10, 100, 1000." },
{ id:"c12", skill:"s-cables", obj:"1.1", type:"mcq", card:"ifstatus", sim:"ifstatus",
  q:"<code>show ip interface brief</code> shows G0/1 as <b>administratively down / down</b>. What fixes it?",
  opts:["Replace the cable","Enter no shutdown on the interface","Set the duplex to auto","Add an IP address"], ans:1,
  why:"\"Administratively down\" means someone configured <code>shutdown</code>. Bring it up with <code>no shutdown</code>." },
{ id:"c13", skill:"s-cables", obj:"1.1", type:"cli", card:"ifstatus", sim:"ifstatus",
  q:"Re-enable an interface that was shut down.",
  prompt:"R1(config-if)#", ans:["no shutdown"],
  why:"<code>no shutdown</code> (or <code>no shut</code>) brings the interface out of the administratively down state." },
{ id:"c14", skill:"s-cables", obj:"1.1", type:"mcq", card:"ifstatus", sim:"ifstatus",
  q:"An interface shows <b>up / down</b> (status up, line protocol down). Which layer is the problem most likely at?",
  opts:["Layer 1","Layer 2","Layer 3","Layer 4"], ans:1,
  why:"Status up means Layer 1 is fine. Line protocol down means the <b>data link</b> isn't working, e.g. an encapsulation mismatch or keepalive failure." },
{ id:"c15", skill:"s-cables", obj:"1.1", type:"mcq", card:"fiber", sim:"fiber",
  q:"A fiber uplink shows very low receive power (dBm) and intermittent errors. What is the most likely cause?",
  opts:["A duplex mismatch","A dirty or damaged fiber connector","A wrong subnet mask","An unconfigured trunk"], ans:1,
  why:"Low optical receive power is a <b>signal level</b> problem: dirty or damaged connectors, tight bends, too much distance, or mismatched fiber or optics." },
{ id:"c16", skill:"s-cables", obj:"1.1", type:"mcq", card:"duplex", sim:"speed",
  q:"One end of a copper link is hard-coded to 100 Mbps and the other to 1000 Mbps. What is the typical result?",
  opts:["The link works at 100 Mbps","The link comes up with late collisions","The link stays down","The link works but drops broadcasts"], ans:2,
  why:"A <b>speed</b> mismatch with both ends hard-coded normally means the link doesn't come up at all (down/down, or notconnect on a switch)." },

/* ---------- IPv4 Addressing (1.3) ---------- */
{ id:"i1", skill:"s-ipv4", obj:"1.3", type:"multi", card:"rfc1918", sim:"private",
  q:"Which three are RFC 1918 private addresses? (Choose three.)",
  opts:["10.20.1.1","172.31.255.1","192.168.100.5","172.32.0.1","169.254.10.1"], ans:[0,1,2],
  why:"Private ranges: 10.0.0.0/8, 172.16.0.0–172.31.255.255, 192.168.0.0/16.",
  whyOpt:{3:"172.32.x.x is just outside 172.16.0.0/12, which ends at 172.31.255.255.",4:"169.254.x.x is APIPA link-local, not RFC 1918."} },
{ id:"i2", skill:"s-ipv4", obj:"1.3", type:"mcq", card:"rfc1918", sim:"apipa",
  q:"A Windows laptop has the address 169.254.33.7. What does this tell you?",
  opts:["It has a static address","It could not reach a DHCP server","It is on a guest VLAN","It is using IPv6"], ans:1,
  why:"169.254.0.0/16 is <b>APIPA</b>, which the OS assigns itself when DHCP fails. Check the cable or Wi-Fi, the VLAN, the DHCP server and any relay (<code>ip helper-address</code>)." },
{ id:"i3", skill:"s-ipv4", obj:"1.3", type:"mcq", card:"masks", sim:"binary",
  q:"What is binary <code>11110000</code> in decimal?",
  opts:["224","240","248","192"], ans:1,
  why:"128 + 64 + 32 + 16 = <b>240</b>, so /20 or /28 depending on the octet." },
{ id:"i4", skill:"s-ipv4", obj:"1.3", type:"mcq", card:"masks", sim:"prefix-mask",
  q:"Which subnet mask is equal to /26?",
  opts:["255.255.255.128","255.255.255.192","255.255.255.224","255.255.255.240"], ans:1,
  why:"/26 = 24 + 2 bits, and 2 bits in the last octet = 128 + 64 = <b>192</b>." },
{ id:"i5", skill:"s-ipv4", obj:"1.3", type:"mcq", card:"masks", sim:"hosts",
  q:"How many usable host addresses does a /27 subnet have?",
  opts:["14","30","32","62"], ans:1,
  why:"32 − 27 = 5 host bits. 2⁵ = 32, minus network and broadcast = <b>30</b>.",
  whyOpt:{2:"32 is the total. Take away the network and broadcast addresses."} },
{ id:"i6", skill:"s-ipv4", obj:"1.3", type:"match", card:"masks", sim:"prefix-mask",
  q:"Match each prefix to its mask.",
  pairs:[["/24","255.255.255.0"],["/25","255.255.255.128"],["/28","255.255.255.240"],["/30","255.255.255.252"]],
  why:"Count the 1 bits: /25 adds 128, /28 adds 240, /30 adds 252." },
{ id:"i7", skill:"s-ipv4", obj:"1.3", type:"mcq", card:"hostcfg", sim:"gw",
  q:"A host is set to 192.168.1.70/26 with default gateway 192.168.1.1. It can reach local hosts but nothing remote. Why?",
  opts:["The mask is invalid","The gateway is not in the host's subnet","192.168.1.70 is a broadcast address","Private addresses can't use a gateway"], ans:1,
  why:"/26 has block size 64, so the host is in <b>192.168.1.64</b>–.127. The gateway .1 is in the .0 subnet, so the host can't reach it. The gateway must sit in the same subnet as the host." },
{ id:"i8", skill:"s-ipv4", obj:"1.3", type:"mcq", card:"rfc1918", sim:"loopback",
  q:"What does a successful <code>ping 127.0.0.1</code> prove?",
  opts:["The default gateway is reachable","The NIC cable is plugged in","The host's TCP/IP stack is working","DNS is working"], ans:2,
  why:"127.0.0.1 is <b>loopback</b>. The packet never leaves the host, so it only tests the local IP stack." },
{ id:"i9", skill:"s-ipv4", obj:"1.3", type:"cli", card:"hostcfg", sim:"ipcfg",
  q:"Give this router interface the address <b>192.168.10.1</b> with a <b>/24</b> mask.",
  prompt:"R1(config-if)#", ans:["ip address 192.168.10.1 255.255.255.0"],
  why:"IOS takes a dotted mask: <code>ip address 192.168.10.1 255.255.255.0</code>. Don't forget <code>no shutdown</code> on routers." },
{ id:"i10", skill:"s-ipv4", obj:"1.3", type:"mcq", card:"hostcfg", sim:"samesub",
  q:"PC1 is 10.1.1.10/24 and PC2 is 10.1.2.10/24. They're on the same switch and VLAN, with no router. Can they ping each other?",
  opts:["Yes, they share a switch","Yes, because both are in 10.0.0.0/8","No, they are in different subnets","No, because 10.x addresses can't ping"], ans:2,
  why:"With /24, PC1 is in 10.1.1.0 and PC2 is in 10.1.2.0. Each sees the other as remote and sends to its default gateway, and there isn't one." },
{ id:"i11", skill:"s-ipv4", obj:"1.3", type:"mcq", card:"blocksize", sim:"validhost",
  q:"Which address can be assigned to a host in <b>172.16.8.0/22</b>?",
  opts:["172.16.8.0","172.16.11.255","172.16.10.255","172.16.12.1"], ans:2,
  why:"/22 has block 4 in the third octet, so the range is 172.16.8.0–172.16.11.255. Usable: .8.1 to .11.254. <b>172.16.10.255</b> sits in the middle and is valid, even though it ends in 255.",
  whyOpt:{0:"That's the network address.",1:"That's the broadcast address.",3:"172.16.12.x is the next subnet."} },
{ id:"i12", skill:"s-ipv4", obj:"1.3", type:"mcq", card:"masks", sim:"fitq",
  q:"Which is the smallest subnet that supports <b>50</b> hosts?",
  opts:["/25","/26","/27","/28"], ans:1,
  why:"/27 gives 30 hosts, which isn't enough. /26 gives 62, the smallest that fits 50." },
{ id:"i13", skill:"s-ipv4", obj:"1.3", type:"mcq", card:"hostcfg", sim:"dns",
  q:"A user can <code>ping 8.8.8.8</code> but can't open websites by name. What is most likely misconfigured?",
  opts:["Default gateway","Subnet mask","DNS server","IP address"], ans:2,
  why:"Reaching an internet IP proves the address, mask and gateway work. Names failing points to <b>DNS</b>." },

/* ---------- Subnetting drills (generated) ---------- */
{ id:"sn1", skill:"s-subnet", obj:"1.3", type:"mcq", card:"blocksize", sim:"blk",
  q:"What is the block size for a /27 in the last octet?",
  opts:["16","27","32","64"], ans:2,
  why:"/27 → mask .224 → 256 − 224 = <b>32</b>." },
{ id:"sn2", skill:"s-subnet", obj:"1.3", type:"mcq", card:"blocksize", sim:"blk",
  q:"What is the network address of <b>10.4.77.200/20</b>?",
  opts:["10.4.64.0","10.4.72.0","10.4.77.0","10.4.0.0"], ans:0,
  why:"/20 → third octet mask 240 → block 16. Multiples are 64, 80… and 77 falls in 64–79, so the network is <b>10.4.64.0</b>." },

/* ---------- IPv6 Addressing (1.4) ---------- */
{ id:"v1", skill:"s-ipv6", obj:"1.4", type:"mcq", card:"v6format", sim:"v6len",
  q:"How many bits long is an IPv6 address?",
  opts:["32","64","128","256"], ans:2,
  why:"IPv6 is <b>128 bits</b>: 8 hextets × 16 bits." },
{ id:"v2", skill:"s-ipv6", obj:"1.4", type:"mcq", card:"v6format", sim:"v6comp",
  q:"What is the shortest valid form of <code>2001:0db8:0000:0000:0000:0000:0000:0001</code>?",
  opts:["2001:db8::1","2001:db8:0:0::1:","2001:db8::0001::","2001:0db8::01"], ans:0,
  why:"Drop leading zeros and collapse the run of zero hextets once with ::, giving <code>2001:db8::1</code>." },
{ id:"v3", skill:"s-ipv6", obj:"1.4", type:"mcq", card:"v6format", sim:"v6comp",
  q:"Which IPv6 address is <b>invalid</b>?",
  opts:["2001:db8:0:1::5","fe80::1","2001:db8::1::5","::1"], ans:2,
  why:"<code>::</code> may appear only <b>once</b>. With two, there's no way to tell how many zeros each one stands for." },
{ id:"v4", skill:"s-ipv6", obj:"1.4", type:"match", card:"v6types", sim:"v6types",
  q:"Match each IPv6 address type to its prefix.",
  pairs:[["Global unicast","2000::/3"],["Link-local","FE80::/10"],["Unique local","FC00::/7"],["Multicast","FF00::/8"]],
  why:"Global starts with 2 or 3, link-local with FE80, unique local with FC or FD, multicast with FF." },
{ id:"v5", skill:"s-ipv6", obj:"1.4", type:"mcq", card:"v6format", sim:"v6prefix",
  q:"What prefix length is standard for an IPv6 LAN subnet?",
  opts:["/48","/56","/64","/128"], ans:2,
  why:"<b>/64</b>. SLAAC and EUI-64 both need a 64-bit interface ID. /48 and /56 are typical site allocations, and /128 is a single host." },
{ id:"v6", skill:"s-ipv6", obj:"1.4", type:"mcq", card:"eui64", sim:"eui",
  q:"In modified EUI-64, what happens to the 48-bit MAC address?",
  opts:["FFFE is inserted in the middle and the 7th bit is flipped","FFFF is appended to the end","The MAC is reversed and padded with zeros","The MAC is hashed with the prefix"], ans:0,
  why:"Split the MAC, insert <code>FFFE</code>, flip the <b>U/L bit</b> (7th bit of the first byte)." },
{ id:"v7", skill:"s-ipv6", obj:"1.4", type:"cli", card:"slaac", sim:"v6route",
  q:"Let this router route IPv6 and send router advertisements.",
  prompt:"R1(config)#", ans:["ipv6 unicast-routing"],
  why:"<code>ipv6 unicast-routing</code> in global config. Without it, the router won't forward IPv6 or send RAs for SLAAC." },
{ id:"v8", skill:"s-ipv6", obj:"1.4", type:"cli", card:"eui64", sim:"v6addr",
  q:"Configure this interface with prefix <b>2001:db8:acad:1::/64</b>, building the interface ID with EUI-64.",
  prompt:"R1(config-if)#", ans:["ipv6 address 2001:db8:acad:1::/64 eui-64"],
  why:"<code>ipv6 address 2001:db8:acad:1::/64 eui-64</code>. The router fills in the last 64 bits from its MAC." },
{ id:"v9", skill:"s-ipv6", obj:"1.4", type:"mcq", card:"slaac", sim:"v6route",
  q:"Hosts on a LAN only have FE80:: addresses and no global IPv6 address. The router interface has a /64 configured. What is most likely missing?",
  opts:["ipv6 unicast-routing on the router","A DNS server","An IPv4 default gateway","EUI-64 on the hosts"], ans:0,
  why:"Hosts need a <b>Router Advertisement</b> to learn the prefix for SLAAC. IOS only sends RAs once <code>ipv6 unicast-routing</code> is enabled." },
{ id:"v10", skill:"s-ipv6", obj:"1.4", type:"mcq", card:"v6types", sim:"v6bcast",
  q:"What replaces IPv4 broadcast in IPv6?",
  opts:["Anycast","Multicast","Unicast flooding","Nothing, IPv6 still uses broadcast"], ans:1,
  why:"IPv6 has <b>no broadcast</b>. Multicast groups such as FF02::1 (all nodes) do that job." },
{ id:"v11", skill:"s-ipv6", obj:"1.4", type:"mcq", card:"v6types", sim:"v6types",
  q:"Which address type is created automatically on every IPv6-enabled interface, even with no router present?",
  opts:["Global unicast","Unique local","Link-local","Anycast"], ans:2,
  why:"A <b>link-local</b> (FE80::/10) address is always generated. It's used for neighbor discovery and as the next hop in routing." },
{ id:"v12", skill:"s-ipv6", obj:"1.4", type:"mcq", card:"eui64", sim:"eui",
  q:"MAC <code>00:1A:2B:3C:4D:5E</code>. What is its EUI-64 interface ID?",
  opts:["001A:2BFF:FE3C:4D5E","021A:2BFF:FE3C:4D5E","021A:2BFF:FF3C:4D5E","001A:2B3C:4D5E:FFFE"], ans:1,
  why:"Insert FFFE → 001A:2BFF:FE3C:4D5E, then flip the 7th bit: 00 → <b>02</b>, giving 021A:2BFF:FE3C:4D5E.",
  whyOpt:{0:"Close, but the 7th bit hasn't been flipped (00 should become 02)."} },

/* ---------- DHCP on IOS (1.7) ---------- */
{ id:"dh1", skill:"s-dhcp", obj:"1.7", type:"order", card:"dora", sim:"dora",
  q:"Put the DHCP exchange in order.",
  items:["Discover","Offer","Request","Acknowledge"],
  why:"DORA: the client Discovers, the server Offers, the client Requests that offer, and the server Acknowledges." },
{ id:"dh2", skill:"s-dhcp", obj:"1.7", type:"multi", card:"dora", sim:"dora",
  q:"Which two DHCP messages does the <b>client</b> send as broadcasts? (Choose two.)",
  opts:["Discover","Offer","Request","Acknowledge"], ans:[0,2],
  why:"The client has no address yet, so it broadcasts both <b>Discover</b> and <b>Request</b> to 255.255.255.255. Broadcasting the Request also tells other servers their offers weren't taken.",
  whyOpt:{1:"Offer comes from the server, not the client.",3:"Acknowledge comes from the server, not the client."} },
{ id:"dh3", skill:"s-dhcp", obj:"1.7", type:"match", card:"dhcpios", sim:"pool-cmds",
  q:"Match each DHCP pool command to what it hands out.",
  pairs:[["network","The subnet to lease from"],["default-router","The clients' gateway"],["dns-server","The name server"],["lease","How long an address is kept"]],
  why:"Inside <code>ip dhcp pool</code>: <code>network</code> sets the range, <code>default-router</code> the gateway, <code>dns-server</code> DNS, and <code>lease</code> the duration." },
{ id:"dh4", skill:"s-dhcp", obj:"1.7", type:"cli", card:"dhcpios", sim:"dhcp-excl",
  q:"Stop the router handing out <b>192.168.10.1</b> to <b>192.168.10.10</b>, which are reserved for the gateway and printers.",
  prompt:"R1(config)#", ans:["ip dhcp excluded-address 192.168.10.1 192.168.10.10"],
  why:"<code>ip dhcp excluded-address 192.168.10.1 192.168.10.10</code> in <b>global</b> config, not inside the pool." },
{ id:"dh5", skill:"s-dhcp", obj:"1.7", type:"cli", card:"dhcpios", sim:"dhcp-pool",
  q:"Create a DHCP pool called <b>LAN</b>.",
  prompt:"R1(config)#", ans:["ip dhcp pool lan"],
  why:"<code>ip dhcp pool LAN</code> enters dhcp-config mode, where you add network, default-router and so on." },
{ id:"dh6", skill:"s-dhcp", obj:"1.7", type:"cli", card:"dhcpios", sim:"dhcp-pool",
  q:"In this pool, lease addresses from <b>192.168.10.0/24</b>.",
  prompt:"R1(dhcp-config)#", ans:["network 192.168.10.0 255.255.255.0","network 192.168.10.0 /24"],
  why:"<code>network 192.168.10.0 255.255.255.0</code>. IOS also accepts <code>/24</code> here." },
{ id:"dh7", skill:"s-dhcp", obj:"1.7", type:"cli", card:"dhcpios", sim:"dhcp-gw",
  q:"Give clients <b>192.168.10.1</b> as their default gateway.",
  prompt:"R1(dhcp-config)#", ans:["default-router 192.168.10.1"],
  why:"<code>default-router 192.168.10.1</code>. Without it, clients can't reach other subnets." },
{ id:"dh8", skill:"s-dhcp", obj:"1.7", type:"cli", card:"relay", sim:"relay",
  q:"This is the LAN interface clients use as their gateway. Relay their DHCP requests to the server at <b>10.1.1.5</b>.",
  prompt:"R1(config-if)#", ans:["ip helper-address 10.1.1.5"],
  why:"<code>ip helper-address 10.1.1.5</code> on the <b>client-facing</b> interface turns the broadcast into a unicast to the server." },
{ id:"dh9", skill:"s-dhcp", obj:"1.7", type:"tap", card:"relay", sim:"relay",
  q:"PC1's LAN gets 169.254.x.x addresses. The DHCP server is two routers away. Tap the interface where <code>ip helper-address</code> belongs.",
  diagram:{ w:340, h:180,
    nodes:[{id:"pc1",type:"pc",x:40,y:36,label:"PC1"},{id:"sw1",type:"switch",x:40,y:136,label:"SW1"},{id:"r1",type:"router",x:170,y:136,label:"R1"},{id:"r2",type:"router",x:300,y:136,label:"R2"},{id:"srv",type:"server",x:300,y:32,label:"DHCP"}],
    links:[{id:"A",a:"pc1",b:"sw1",label:"access"},{id:"B",a:"sw1",b:"r1",label:"R1 G0/0"},{id:"C",a:"r1",b:"r2",label:"R1 G0/1"},{id:"D",a:"r2",b:"srv",label:"R2 G0/0"}] },
  ans:"B",
  why:"The relay goes on the router interface that <b>receives the client broadcasts</b>, which is R1 G0/0, the PCs' default gateway. R2 never sees the broadcast because R1 doesn't forward it." },
{ id:"dh10", skill:"s-dhcp", obj:"1.7", type:"mcq", card:"relay", sim:"relay-why",
  q:"Why is <code>ip helper-address</code> needed when the DHCP server is on a different subnet?",
  opts:["DHCP only works over TCP","Routers don't forward broadcasts, and Discover is a broadcast","The server needs the client's MAC address","Switches block UDP 67"], ans:1,
  why:"The client broadcasts its Discover. Routers stop broadcasts, so without a relay it never reaches a server on another subnet." },
{ id:"dh11", skill:"s-dhcp", obj:"1.7", type:"mcq", card:"relay", sim:"relay-why",
  q:"A central DHCP server serves 20 VLANs through relays. How does it know which pool to use for a request?",
  opts:["From the client's MAC address","From the VLAN tag on the frame","From the relay's interface address (giaddr) in the request","It always uses the first pool"], ans:2,
  why:"The relay writes its receiving interface IP into <b>giaddr</b>. The server picks the pool whose network contains that address." },
{ id:"dh12", skill:"s-dhcp", obj:"1.7", type:"mcq", card:"dhcpfix", sim:"dhcp-gw",
  q:"R1's pool is:<br><code>ip dhcp pool LAN</code><br><code> network 192.168.10.0 255.255.255.0</code><br><code> dns-server 8.8.8.8</code><br>Clients get addresses and can ping each other, but can't reach other subnets. What's missing?",
  opts:["excluded-address","default-router","lease","domain-name"], ans:1,
  why:"Without <code>default-router</code>, clients have no gateway, so local traffic works but nothing off-subnet does." },
{ id:"dh13", skill:"s-dhcp", obj:"1.7", type:"mcq", card:"dhcpfix", sim:"pool-match",
  q:"R1's LAN interface is 192.168.10.1/24. Its only pool is <code>network 192.168.20.0 255.255.255.0</code>, and there's no relay. What happens to clients?",
  opts:["They get 192.168.20.x addresses","They get no address and fall back to 169.254.x.x","They get 192.168.10.x addresses anyway","The router assigns them static addresses"], ans:1,
  why:"IOS serves a request from the pool matching the <b>subnet of the interface it arrived on</b>. There's no pool for 192.168.10.0/24, so the client gets no offer." },
{ id:"dh14", skill:"s-dhcp", obj:"1.7", type:"cli", card:"dhcpios", sim:"dhcp-show",
  q:"Show which addresses the router has leased, and to which MAC addresses.",
  prompt:"R1#", ans:["show ip dhcp binding"],
  why:"<code>show ip dhcp binding</code> lists each leased IP with the client hardware address and lease expiry." },
{ id:"dh15", skill:"s-dhcp", obj:"1.7", type:"mcq", card:"dhcpfix", sim:"dhcp-show",
  q:"<code>show ip dhcp conflict</code> lists 192.168.10.20 and 192.168.10.21. What does that mean?",
  opts:["Two clients asked for the same lease","Those addresses answered a ping before being offered, so something already uses them","The pool is exhausted","The relay is misconfigured"], ans:1,
  why:"Before offering an address, IOS pings it. A reply means it's in use, usually by a static device that wasn't excluded, so IOS marks it as a conflict and skips it." },
{ id:"dh16", skill:"s-dhcp", obj:"1.7", type:"cli", card:"dhcpios", sim:"dhcp-client",
  q:"Make this router interface get its own address from a DHCP server, e.g. on an ISP link.",
  prompt:"R1(config-if)#", ans:["ip address dhcp"],
  why:"<code>ip address dhcp</code> makes the router a DHCP <b>client</b> on that interface." },
{ id:"dh17", skill:"s-dhcp", obj:"1.7", type:"mcq", card:"relay", sim:"relay-why",
  q:"The relay is configured and the server logs show it receiving the Discovers, but clients still get nothing. What's a likely cause?",
  opts:["The clients use static addresses","The server has no route back to the relay's (giaddr) subnet","The router needs ipv6 unicast-routing","The switch port is a trunk"], ans:1,
  why:"The server sends its Offer to the giaddr address. If it can't route to that subnet, the reply never arrives." },

/* ---------- Virtualization (1.2) ---------- */
{ id:"hv1", skill:"s-virt", obj:"1.2", type:"mcq", card:"hyper", sim:"hvtype",
  q:"Which hypervisor type runs directly on the server hardware, with no host OS underneath?",
  opts:["Type 1 (bare-metal)","Type 2 (hosted)","Container engine","Emulator"], ans:0,
  why:"<b>Type 1</b> hypervisors such as ESXi, Hyper-V and KVM run on the hardware itself. Type 2 runs as an app on top of an OS." },
{ id:"hv2", skill:"s-virt", obj:"1.2", type:"match", card:"containers", sim:"hvtype",
  q:"Match each product to what it is.",
  pairs:[["VMware ESXi","Type 1 hypervisor"],["Oracle VirtualBox","Type 2 hypervisor"],["Docker","Container engine"],["Kubernetes","Container orchestrator"]],
  why:"ESXi is bare-metal, VirtualBox runs on a desktop OS, Docker runs containers, and Kubernetes schedules containers across many hosts." },
{ id:"hv3", skill:"s-virt", obj:"1.2", type:"multi", card:"containers", sim:"cont",
  q:"Which two describe containers compared with virtual machines? (Choose two.)",
  opts:["They share the host operating system's kernel","Each one boots its own full guest OS","They start in seconds and use fewer resources","They need a Type 1 hypervisor","Only one can run per server"], ans:[0,2],
  why:"Containers package the app and its libraries but reuse the host kernel, so they're small and fast to start.",
  whyOpt:{1:"That's a VM. Containers have no guest OS.",3:"Containers run on a normal host OS and need no hypervisor (though they can run inside a VM)."} },
{ id:"hv4", skill:"s-virt", obj:"1.2", type:"order", card:"hyper", sim:"stack",
  q:"Order the layers of a Type 1 virtualized server, from the bottom up.",
  items:["Physical hardware","Hypervisor","Guest operating system","Application"],
  why:"Hardware → hypervisor → each VM's guest OS → apps inside the VM." },
{ id:"hv5", skill:"s-virt", obj:"1.2", type:"order", card:"containers", sim:"stack",
  q:"Order the layers of a container host, from the bottom up.",
  items:["Physical hardware","Host operating system","Container engine","App and its libraries"],
  why:"There's no guest OS. Containers sit on the engine, which runs on the host OS and its kernel." },
{ id:"hv6", skill:"s-virt", obj:"1.2", type:"mcq", card:"vswitch", sim:"vsw",
  q:"Two VMs on the same host and the same VLAN exchange traffic. What forwards it?",
  opts:["The upstream physical switch","The hypervisor's virtual switch","The default gateway","The host's BIOS"], ans:1,
  why:"The <b>virtual switch</b> inside the hypervisor switches it in software. The frames never leave the server." },
{ id:"hv7", skill:"s-virt", obj:"1.2", type:"mcq", card:"vswitch", sim:"vsw",
  q:"An ESXi host runs VMs in VLANs 10, 20 and 30 over one physical NIC. How should the switch port it connects to be configured?",
  opts:["Access port in VLAN 10","802.1Q trunk carrying VLANs 10, 20 and 30","Routed port with an IP address","Shut down, since the vSwitch handles it"], ans:1,
  why:"Several VLANs share one link, so the port must be an <b>802.1Q trunk</b>. The vSwitch tags each VM's traffic." },
{ id:"hv8", skill:"s-virt", obj:"1.2", type:"mcq", card:"hyper", sim:"hvben",
  q:"What is the main business benefit of server virtualization?",
  opts:["Faster Wi-Fi","Running many workloads on fewer physical servers","Removing the need for an OS","Eliminating backups"], ans:1,
  why:"<b>Consolidation</b>: better use of hardware, with less power, cooling and rack space." },
{ id:"hv9", skill:"s-virt", obj:"1.2", type:"mcq", card:"hyper", sim:"hvtype",
  q:"A Type 2 hypervisor such as VMware Workstation runs…",
  opts:["Directly on the hardware","As an application on top of a host OS","Inside a container","On the network switch"], ans:1,
  why:"Type 2 (hosted) hypervisors are apps on Windows, macOS or Linux. They suit labs and desktops." },
{ id:"hv10", skill:"s-virt", obj:"1.2", type:"mcq", card:"containers", sim:"cont",
  q:"What does a VM have that a container doesn't?",
  opts:["Network access","Its own guest OS kernel","An IP address","Application code"], ans:1,
  why:"Every VM boots a full OS with its own kernel. Containers share the host's kernel." },
{ id:"hv11", skill:"s-virt", obj:"1.2", type:"mcq", card:"hyper", sim:"hvben",
  q:"One VM on a host hits a kernel panic and crashes. What happens to the other VMs on that host?",
  opts:["They all crash","They keep running, because VMs are isolated","They pause until it reboots","They migrate automatically"], ans:1,
  why:"The hypervisor isolates each VM, so a guest OS crash stays inside that VM." },
{ id:"hv12", skill:"s-virt", obj:"1.2", type:"mcq", card:"vswitch", sim:"vmac",
  q:"Where does a VM's MAC address come from?",
  opts:["The physical NIC's burned-in address","The hypervisor generates one for the VM's virtual NIC","The DHCP server","The upstream switch"], ans:1,
  why:"Each vNIC gets a <b>virtual MAC</b> from the hypervisor, so the physical switch learns many MACs on the host's port." },
{ id:"hv13", skill:"s-virt", obj:"1.2", type:"mcq", card:"hyper", sim:"hvben",
  q:"Moving a running VM to another physical host with no downtime is called…",
  opts:["Cold cloning","Live migration (e.g. vMotion)","Snapshotting","Containerization"], ans:1,
  why:"<b>Live migration</b> copies memory while the VM runs, then switches over, which is useful for hardware maintenance." },
{ id:"hv14", skill:"s-virt", obj:"1.2", type:"mcq", card:"containers", sim:"cont",
  q:"What is a container <b>image</b>?",
  opts:["A screenshot of a running container","A read-only package of an app and its dependencies that containers start from","A backup of a VM's disk","A hypervisor installer"], ans:1,
  why:"An image is the template. Running it creates a container, and many containers can start from one image." },

/* ---------- Wireless RF (1.5 a, b, d) ---------- */
{ id:"rf1", skill:"s-rf", obj:"1.5", type:"multi", card:"bands", sim:"ch24",
  q:"Which three 2.4 GHz channels don't overlap at 20 MHz? (Choose three.)",
  opts:["1","3","6","9","11","13"], ans:[0,2,4],
  why:"Channels are 5 MHz apart but about 20 MHz wide, so only <b>1, 6 and 11</b> are clear of each other." },
{ id:"rf2", skill:"s-rf", obj:"1.5", type:"tap", card:"interfere", sim:"ch24",
  q:"Four 2.4 GHz APs cover one floor. Tap the AP whose channel <b>overlaps</b> its neighbours.",
  diagram:{ w:340, h:200,
    nodes:[{id:"ap1",type:"ap",x:70,y:50,label:"AP1 · ch 1"},{id:"ap2",type:"ap",x:270,y:50,label:"AP2 · ch 6"},{id:"ap3",type:"ap",x:70,y:150,label:"AP3 · ch 11"},{id:"ap4",type:"ap",x:270,y:150,label:"AP4 · ch 4"}],
    links:[] },
  ans:"ap4",
  why:"Channel 4 overlaps both 1 and 6, causing <b>adjacent-channel interference</b>. Move it to 1, 6 or 11, whichever is furthest from same-channel neighbours." },
{ id:"rf3", skill:"s-rf", obj:"1.5", type:"mcq", card:"bands", sim:"band",
  q:"Compared with 5 GHz, the 2.4 GHz band…",
  opts:["Has more non-overlapping channels","Travels farther and goes through walls better, but has only three clean channels","Is only used by Wi-Fi 6E","Has no interference sources"], ans:1,
  why:"Lower frequency means longer range and better penetration, but 2.4 GHz is crowded, with only 1/6/11 clear." },
{ id:"rf4", skill:"s-rf", obj:"1.5", type:"match", card:"bands", sim:"std",
  q:"Match the Wi-Fi standard to its band.",
  pairs:[["802.11b/g","2.4 GHz only"],["802.11ac (Wi-Fi 5)","5 GHz only"],["802.11n (Wi-Fi 4)","2.4 and 5 GHz"],["Wi-Fi 6E","Adds 6 GHz"]],
  why:"b/g are 2.4 GHz, a/ac are 5 GHz, n and ax do both, and 6E adds 6 GHz." },
{ id:"rf5", skill:"s-rf", obj:"1.5", type:"mcq", card:"rfbehave", sim:"behave",
  q:"A signal hits a metal filing cabinet and bounces off. What is this called?",
  opts:["Absorption","Reflection","Refraction","Diffraction"], ans:1,
  why:"Metal <b>reflects</b> RF. Reflections arriving at different times cause multipath." },
{ id:"rf6", skill:"s-rf", obj:"1.5", type:"match", card:"rfbehave", sim:"behave",
  q:"Match each RF behaviour to what happens.",
  pairs:[["Absorption","Soaked up by water, people, walls"],["Reflection","Bounces off metal or glass"],["Refraction","Bends passing into another material"],["Scattering","Breaks up off rough surfaces or dust"]],
  why:"These four, plus diffraction (bending around obstacles), explain most coverage surprises." },
{ id:"rf7", skill:"s-rf", obj:"1.5", type:"mcq", card:"rfmath", sim:"snrq",
  q:"Signal is −65 dBm and the noise floor is −90 dBm. What's the SNR?",
  opts:["−155 dB","25 dB","−25 dB","65 dB"], ans:1,
  why:"SNR = signal − noise = −65 − (−90) = <b>25 dB</b>." },
{ id:"rf8", skill:"s-rf", obj:"1.5", type:"mcq", card:"rfmath", sim:"dbq",
  q:"An AP's transmit power goes up by 3 dB. Roughly what happens to its power in milliwatts?",
  opts:["It goes up by 3 mW","It doubles","It goes up 10×","It halves"], ans:1,
  why:"+3 dB ≈ ×2. +10 dB = ×10." },
{ id:"rf9", skill:"s-rf", obj:"1.5", type:"mcq", card:"interfere", sim:"cci",
  q:"Two neighbouring APs both use channel 36 and can hear each other. What does this cause?",
  opts:["Adjacent-channel interference","Co-channel interference: they share airtime and take turns","A DFS event","Nothing, because 5 GHz channels never interfere"], ans:1,
  why:"Same channel = <b>co-channel interference</b>. Both cells contend for the same airtime, so throughput drops." },
{ id:"rf10", skill:"s-rf", obj:"1.5", type:"multi", card:"interfere", sim:"noise",
  q:"Which two commonly interfere with 2.4 GHz Wi-Fi? (Choose two.)",
  opts:["Microwave ovens","Bluetooth devices","FM radio stations","Ethernet cables","Weather radar"], ans:[0,1],
  why:"Microwaves and Bluetooth both use 2.4 GHz.",
  whyOpt:{4:"Radar affects 5 GHz DFS channels, not 2.4 GHz."} },
{ id:"rf11", skill:"s-rf", obj:"1.5", type:"mcq", card:"bands", sim:"dfs",
  q:"An AP on a 5 GHz DFS channel suddenly switches channel and clients briefly drop. Most likely reason?",
  opts:["Its DHCP pool ran out","It detected radar and had to leave the channel","A client used WEP","Its 2.4 GHz radio failed"], ans:1,
  why:"On <b>DFS</b> channels the AP must vacate when it detects radar." },
{ id:"rf12", skill:"s-rf", obj:"1.5", type:"mcq", card:"rfmath", sim:"rssi",
  q:"Which RSSI is the <b>strongest</b> signal?",
  opts:["−85 dBm","−72 dBm","−60 dBm","−48 dBm"], ans:3,
  why:"RSSI is negative, and the closer to zero, the stronger. −48 dBm is excellent, −85 dBm is barely usable." },
{ id:"rf13", skill:"s-rf", obj:"1.5", type:"mcq", card:"wifiterms", sim:"terms",
  q:"What is a BSSID?",
  opts:["The network name users see","The MAC address of the AP radio serving an SSID","The RADIUS shared secret","The channel number"], ans:1,
  why:"The SSID is the name. The <b>BSSID</b> is the radio's MAC, so one SSID on many APs has many BSSIDs." },
{ id:"rf14", skill:"s-rf", obj:"1.5", type:"mcq", card:"rfbehave", sim:"csma",
  q:"How do Wi-Fi clients share the air?",
  opts:["CSMA/CD","CSMA/CA","Token passing","Full duplex"], ans:1,
  why:"Wi-Fi is half-duplex and uses <b>CSMA/CA</b>, avoiding collisions because radios can't detect them while they're transmitting." },
{ id:"rf15", skill:"s-rf", obj:"1.5", type:"mcq", card:"bands", sim:"bond",
  q:"Why are 40 MHz channels usually avoided in 2.4 GHz?",
  opts:["They're illegal","They use most of the band, leaving no clean channels for neighbouring APs","They only work with WEP","They need 6 GHz radios"], ans:1,
  why:"A 40 MHz channel swallows most of the ~80 MHz band, so neighbouring APs can't avoid overlap. Keep 2.4 GHz at 20 MHz." },
{ id:"rf16", skill:"s-rf", obj:"1.5", type:"mcq", card:"rfbehave", sim:"freq",
  q:"Compared with 2.4 GHz, a 6 GHz signal has…",
  opts:["A longer wavelength and more range","A shorter wavelength and generally less range","The same range","No attenuation through walls"], ans:1,
  why:"Higher frequency means a shorter wavelength and more attenuation, so 6 GHz cells are smaller." },
{ id:"rf17", skill:"s-rf", obj:"1.5", type:"mcq", card:"wifiterms", sim:"terms",
  q:"Several APs share one SSID so clients can roam between them. This is a…",
  opts:["BSS","IBSS","ESS","WLC"], ans:2,
  why:"An <b>ESS</b> (extended service set) joins several BSSs under one SSID. An IBSS is ad hoc, with no AP." },

/* ---------- Wireless security (1.5 c) ---------- */
{ id:"ws1", skill:"s-wsec", obj:"1.5", type:"order", card:"wifisec", sim:"wpa-gen",
  q:"Order these Wi-Fi security protocols from oldest to newest.",
  items:["WEP","WPA","WPA2","WPA3"],
  why:"WEP (broken) → WPA (TKIP stop-gap) → WPA2 (AES-CCMP) → WPA3 (SAE, PMF)." },
{ id:"ws2", skill:"s-wsec", obj:"1.5", type:"match", card:"wifisec", sim:"wpa-gen",
  q:"Match each protocol to what defines it.",
  pairs:[["WEP","RC4, cracked in minutes"],["WPA","TKIP stop-gap"],["WPA2","AES-CCMP"],["WPA3","SAE and mandatory PMF"]],
  why:"Each generation fixed the last one's encryption or authentication weaknesses." },
{ id:"ws3", skill:"s-wsec", obj:"1.5", type:"mcq", card:"wifisec", sim:"sae",
  q:"What replaces the pre-shared key exchange in WPA3-Personal?",
  opts:["TKIP","SAE (Simultaneous Authentication of Equals)","EAP-TLS","WEP keys"], ans:1,
  why:"<b>SAE</b> is a password-authenticated key exchange that gives forward secrecy." },
{ id:"ws4", skill:"s-wsec", obj:"1.5", type:"mcq", card:"wifisec", sim:"sae",
  q:"Why is WPA3-Personal stronger than WPA2-Personal against password guessing?",
  opts:["Longer SSIDs","SAE stops offline dictionary attacks on captured handshakes","It uses RC4","It hides the SSID"], ans:1,
  why:"With WPA2-PSK, an attacker can capture the 4-way handshake and guess passwords offline. With SAE, each guess needs a live exchange." },
{ id:"ws5", skill:"s-wsec", obj:"1.5", type:"match", card:"dot1x", sim:"dot1x",
  q:"Match the 802.1X role to the device.",
  pairs:[["Supplicant","The laptop or phone"],["Authenticator","The AP or WLC"],["Authentication server","The RADIUS server"]],
  why:"The supplicant asks, the authenticator relays EAP, and RADIUS decides." },
{ id:"ws6", skill:"s-wsec", obj:"1.5", type:"mcq", card:"wifisec", sim:"ent",
  q:"A company wants every employee to join Wi-Fi with their own directory username and password. Which mode fits?",
  opts:["WPA2-Personal","WPA2/WPA3-Enterprise (802.1X with RADIUS)","Open with MAC filtering","WEP"], ans:1,
  why:"<b>Enterprise</b> mode authenticates each user through RADIUS. There's no shared passphrase to leak." },
{ id:"ws7", skill:"s-wsec", obj:"1.5", type:"mcq", card:"dot1x", sim:"eap",
  q:"Which EAP method needs a certificate on <b>both</b> the client and the server?",
  opts:["PEAP","EAP-TLS","EAP-FAST","LEAP"], ans:1,
  why:"<b>EAP-TLS</b> uses mutual certificate authentication. PEAP only needs a server certificate." },
{ id:"ws8", skill:"s-wsec", obj:"1.5", type:"mcq", card:"dot1x", sim:"eap",
  q:"How does PEAP protect a user's password?",
  opts:["It sends it in clear text","It builds a TLS tunnel using the server's certificate, then authenticates inside it","It hashes it with WEP","It uses a pre-shared key"], ans:1,
  why:"The outer TLS tunnel (from the server's certificate) protects the inner MSCHAPv2 username and password exchange." },
{ id:"ws9", skill:"s-wsec", obj:"1.5", type:"mcq", card:"wifisec", sim:"enc",
  q:"Which encryption does WPA2 use?",
  opts:["RC4","TKIP","AES-CCMP","3DES"], ans:2,
  why:"WPA2 requires <b>AES-CCMP</b>. TKIP and RC4 belong to WPA and WEP." },
{ id:"ws10", skill:"s-wsec", obj:"1.5", type:"mcq", card:"wifisec", sim:"owe",
  q:"A café wants a guest SSID with no password, but with each client's traffic to the AP still encrypted. What provides this?",
  opts:["WEP","OWE (Enhanced Open)","WPA2-Personal","Hiding the SSID"], ans:1,
  why:"<b>OWE</b> does an unauthenticated key exchange, so traffic is encrypted even with no password." },
{ id:"ws11", skill:"s-wsec", obj:"1.5", type:"mcq", card:"bands", sim:"owe",
  q:"In which band is WPA2 <b>not</b> allowed, so SSIDs must use WPA3 or OWE?",
  opts:["2.4 GHz","5 GHz","6 GHz","All of them"], ans:2,
  why:"<b>6 GHz</b> (Wi-Fi 6E and 7) requires WPA3 or OWE. A 6 GHz-only SSID won't take WPA2-only clients." },
{ id:"ws12", skill:"s-wsec", obj:"1.5", type:"mcq", card:"wifisec", sim:"pmf",
  q:"What does Protected Management Frames (PMF, 802.11w) defend against?",
  opts:["Radar","Spoofed deauthentication and disassociation attacks","Co-channel interference","DHCP starvation"], ans:1,
  why:"PMF signs management frames, so an attacker can't forge deauths to kick clients off. It's mandatory in WPA3." },
{ id:"ws13", skill:"s-wsec", obj:"1.5", type:"mcq", card:"wifisec", sim:"4way",
  q:"What does the 4-way handshake do?",
  opts:["Assigns the client an IP","Proves both sides hold the key and derives fresh session encryption keys","Chooses the channel","Authenticates the user against RADIUS"], ans:1,
  why:"It confirms the PMK on both sides and derives the temporal keys used to encrypt that session." },
{ id:"ws14", skill:"s-wsec", obj:"1.5", type:"mcq", card:"wifisec", sim:"enc",
  q:"Which options should be disabled on a modern WLAN because they're broken?",
  opts:["WEP and TKIP","AES-CCMP","SAE","802.1X"], ans:0,
  why:"WEP and TKIP are both built on RC4 and are deprecated. Use WPA2 AES or, better, WPA3." },

/* ---------- Client troubleshooting (1.6) ---------- */
{ id:"cl1", skill:"s-client", obj:"1.6", type:"cli", os:"win", card:"clientcmds", sim:"win-ip",
  q:"Show the <b>full</b> IP configuration, including DNS servers, DHCP server, lease times and MAC address.",
  prompt:"C:\\>", ans:["ipconfig /all"],
  why:"<code>ipconfig /all</code>. Plain <code>ipconfig</code> only shows the address, mask and gateway." },
{ id:"cl2", skill:"s-client", obj:"1.6", type:"cli", os:"win", card:"clientcmds", sim:"win-dhcp",
  q:"Ask the DHCP server for a fresh lease.",
  prompt:"C:\\>", ans:["ipconfig /renew"],
  why:"<code>ipconfig /renew</code>, often after <code>ipconfig /release</code>." },
{ id:"cl3", skill:"s-client", obj:"1.6", type:"cli", os:"linux", card:"clientcmds", sim:"lin-ip",
  q:"Show the IP addresses on every interface.",
  prompt:"user@linux:~$", ans:["ip addr","ip address","ip a","ip addr show","ip address show"],
  why:"<code>ip addr</code> (or <code>ip a</code>). <code>ifconfig</code> is the older tool and is often not installed." },
{ id:"cl4", skill:"s-client", obj:"1.6", type:"cli", os:"linux", card:"clientcmds", sim:"lin-route",
  q:"Show the routing table, including the default gateway.",
  prompt:"user@linux:~$", ans:["ip route","ip r","ip route show"],
  why:"<code>ip route</code>. The default gateway shows as <code>default via …</code>." },
{ id:"cl5", skill:"s-client", obj:"1.6", type:"cli", os:"mac", card:"clientcmds", sim:"mac-ip",
  q:"Show just the IPv4 address of the interface <b>en0</b>.",
  prompt:"user@mac ~ %", ans:["ipconfig getifaddr en0"],
  why:"<code>ipconfig getifaddr en0</code>. On macOS, <code>ipconfig</code> is a different tool from Windows." },
{ id:"cl6", skill:"s-client", obj:"1.6", type:"cli", os:"win", card:"clientwifi", sim:"win-wifi",
  q:"Show details of the current Wi-Fi connection: SSID, signal, channel, radio type and authentication.",
  prompt:"C:\\>", ans:["netsh wlan show interfaces"],
  why:"<code>netsh wlan show interfaces</code> shows the signal percentage, channel, BSSID and auth/cipher." },
{ id:"cl7", skill:"s-client", obj:"1.6", type:"cli", os:"win", card:"clientcmds", sim:"win-dns",
  q:"Clear this PC's cached DNS lookups.",
  prompt:"C:\\>", ans:["ipconfig /flushdns"],
  why:"<code>ipconfig /flushdns</code>, useful after a DNS record changes." },
{ id:"cl8", skill:"s-client", obj:"1.6", type:"match", card:"clientcmds", sim:"tools",
  q:"Match each command to its job.",
  pairs:[["tracert","Trace the path (Windows)"],["traceroute","Trace the path (macOS/Linux)"],["nslookup","Query DNS for a name"],["arp -a","Show the IP-to-MAC cache"]],
  why:"Same idea, different names: Windows uses tracert, macOS and Linux use traceroute." },
{ id:"cl9", skill:"s-client", obj:"1.6", type:"order", card:"clientflow", sim:"flow",
  q:"A user can't browse the web. Order these checks from the bottom of the stack up.",
  items:["Cable or Wi-Fi connected","Valid IP, mask and gateway","Ping the default gateway","Ping a remote IP address","Resolve a name with DNS"],
  why:"Work up the layers. The first check that fails shows you where the fault is." },
{ id:"cl10", skill:"s-client", obj:"1.6", type:"mcq", card:"clientflow", sim:"apipa",
  q:"A laptop is associated to the corporate Wi-Fi, but <code>ipconfig</code> shows 169.254.12.4. What should you check next?",
  opts:["The DNS server","DHCP: the server, scope, the SSID's VLAN, or the relay","The browser proxy","The laptop's MAC address"], ans:1,
  why:"APIPA means no DHCP reply. Check the server, the scope, the VLAN the SSID maps to, and <code>ip helper-address</code>." },
{ id:"cl11", skill:"s-client", obj:"1.6", type:"mcq", card:"clientflow", sim:"layer",
  q:"A PC can ping its default gateway but not 8.8.8.8. Where is the problem?",
  opts:["The PC's NIC","Beyond the gateway: routing, NAT, firewall or the internet link","DNS","The PC's subnet mask"], ans:1,
  why:"The local LAN works, because the gateway replies. The packet dies further on." },
{ id:"cl12", skill:"s-client", obj:"1.6", type:"mcq", card:"clientwifi", sim:"wifi-sec",
  q:"An older laptop sees an SSID but can't connect, while newer devices join fine with the same password. The SSID is set to <b>WPA3-only</b>. Most likely cause?",
  opts:["Wrong IP address","The laptop's adapter or driver doesn't support WPA3","DNS failure","Duplex mismatch"], ans:1,
  why:"A security mismatch. Update the driver, or use WPA2/WPA3 transition mode if old clients must connect." },
{ id:"cl13", skill:"s-client", obj:"1.6", type:"mcq", card:"clientwifi", sim:"wifi-sec",
  q:"A phone joining a WPA2-Enterprise SSID fails at \"validating server certificate\". What is the most likely cause?",
  opts:["The DHCP pool is full","The phone doesn't trust the RADIUS server's certificate","The AP is on channel 11","The SSID is hidden"], ans:1,
  why:"With PEAP or EAP-TLS, the client must trust the server's certificate before it sends credentials." },
{ id:"cl14", skill:"s-client", obj:"1.6", type:"mcq", card:"clientcmds", sim:"dnsfail",
  q:"A Linux host has the right IP and gateway and can ping 8.8.8.8, but <code>ping google.com</code> fails. Which file should you check?",
  opts:["/etc/hosts.allow","/etc/resolv.conf","/etc/passwd","/etc/fstab"], ans:1,
  why:"<code>/etc/resolv.conf</code> lists the DNS servers. IP reachability works, so it's a name-resolution problem." },
{ id:"cl15", skill:"s-client", obj:"1.6", type:"mcq", card:"clientwifi", sim:"mac-wifi",
  q:"On macOS, holding <b>Option</b> and clicking the Wi-Fi icon shows…",
  opts:["The DHCP server's logs","Connection details such as RSSI, noise, channel and security","The routing table","The ARP cache"], ans:1,
  why:"It's a quick way to read signal strength, noise, channel, PHY mode and security without a terminal." },
{ id:"cl16", skill:"s-client", obj:"1.6", type:"mcq", card:"clientflow", sim:"layer",
  q:"A wired Windows PC shows <b>\"Media disconnected\"</b> in ipconfig. Which layer is at fault?",
  opts:["Layer 1: cable, NIC or switch port","Layer 3: wrong IP","Layer 7: browser","DNS"], ans:0,
  why:"There's no link at all, so check the cable, the patch panel, the NIC, and whether the switch port is shut or err-disabled." },
{ id:"cl17", skill:"s-client", obj:"1.6", type:"multi", card:"clientflow", sim:"wronggw",
  q:"A PC is set to 192.168.1.20/24 with default gateway 192.168.2.1. Which two symptoms will the user see? (Choose two.)",
  opts:["Can reach other hosts in 192.168.1.0/24","Can reach the internet","Can't reach other subnets","Gets a 169.254 address","Can browse websites by name"], ans:[0,2],
  why:"Local traffic works, but the gateway sits outside the host's subnet, so nothing off-subnet works." },
{ id:"cl18", skill:"s-client", obj:"1.6", type:"cli", os:"mac", card:"clientcmds", sim:"mac-ip",
  q:"Show the IP address, mask and router for the macOS network service named <b>Wi-Fi</b>.",
  prompt:"user@mac ~ %", ans:["networksetup -getinfo wi-fi"],
  why:"<code>networksetup -getinfo Wi-Fi</code> prints DHCP or manual config, the IP, mask, router and MAC." },

/* ---------- 1.1 extras ---------- */
{ id:"c17", skill:"s-cables", obj:"1.1", type:"mcq", card:"pinout", sim:"pinout",
  q:"How is a straight-through cable wired?",
  opts:["The same standard on both ends (e.g. T568B to T568B)","T568A on one end, T568B on the other","Every pin reversed (1↔8, 2↔7…)","Only pins 1 and 2 connected"], ans:0,
  why:"Straight-through keeps every pin the same end to end.",
  whyOpt:{1:"That's a crossover cable.",2:"That's a rollover (console) cable."} },
{ id:"c18", skill:"s-cables", obj:"1.1", type:"mcq", card:"pinout", sim:"pinout",
  q:"Which pins do 10BASE-T and 100BASE-TX use to send and receive?",
  opts:["1, 2, 3 and 6","4, 5, 7 and 8","All eight pins","1, 2, 7 and 8"], ans:0,
  why:"Two pairs: 1-2 and 3-6. <b>Gigabit and faster use all four pairs</b>, so a damaged brown or blue pair can stop gigabit working while 100 Mbps still does." },
{ id:"c19", skill:"s-cables", obj:"1.1", type:"match", card:"optics", sim:"optics",
  q:"Match each optic to its medium.",
  pairs:[["1000BASE-SX","1 Gbps over multimode"],["1000BASE-LX","1 Gbps over single-mode"],["10GBASE-SR","10 Gbps over multimode"],["10GBASE-LR","10 Gbps single-mode, 10 km"]],
  why:"S = short (multimode, 850 nm). L = long (single-mode, 1310 nm)." },
{ id:"c20", skill:"s-cables", obj:"1.1", type:"mcq", card:"optics", sim:"cable-len",
  q:"You need 10GBASE-T over a 90 m copper run. Which cable category is required?",
  opts:["Cat5e","Cat6","Cat6a","Cat3"], ans:2,
  why:"<b>Cat6a</b> supports 10GBASE-T to 100 m. Cat6 only manages about 55 m at 10G, and Cat5e is rated for 1G." },
{ id:"c21", skill:"s-cables", obj:"1.1", type:"mcq", card:"iferrors", sim:"crc",
  q:"<b>Giants</b> keep increasing on a link between two switches. Most likely cause?",
  opts:["Duplex mismatch","MTU mismatch, with one side sending larger frames","The cable is too long","Wrong VLAN"], ans:1,
  why:"Giants are frames over the maximum size, so one side is sending jumbo frames the other doesn't accept." },
{ id:"c22", skill:"s-cables", obj:"1.1", type:"mcq", card:"optics", sim:"fiber",
  q:"One end of a fiber link has a 10GBASE-SR optic and the other a 10GBASE-LR. What happens?",
  opts:["It links at 1 Gbps","It works fine","The link doesn't come up, because the optics use different wavelengths and fiber types","It links with late collisions"], ans:2,
  why:"SR is 850 nm multimode and LR is 1310 nm single-mode. Both ends need matching optics." },
{ id:"c23", skill:"s-cables", obj:"1.1", type:"mcq", card:"ifstatus", sim:"ifstatus",
  q:"<code>show interfaces status</code> shows <code>a-full a-1000</code> for a port. What does the <b>a-</b> mean?",
  opts:["Administratively set","Autonegotiated","Access port","Alarm raised"], ans:1,
  why:"<b>a-</b> means the value was autonegotiated. Hard-coded values show without it, e.g. <code>full 1000</code>." },
{ id:"c24", skill:"s-cables", obj:"1.1", type:"cli", card:"ifstatus", sim:"show-int",
  q:"Show a one-line summary of every switch port: status, VLAN, duplex, speed and type.",
  prompt:"SW1#", ans:["show interfaces status"],
  why:"<code>show interfaces status</code> is the quickest way to spot notconnect, err-disabled and duplex or speed problems on a switch." },
{ id:"c25", skill:"s-cables", obj:"1.1", type:"mcq", card:"iferrors", sim:"drops",
  q:"<b>Output drops</b> keep rising on an uplink while input errors and CRCs stay at zero. Most likely cause?",
  opts:["A bad cable","Congestion: more traffic than the link can send","Duplex mismatch","Wrong IP address"], ans:1,
  why:"Output drops mean the egress queue was full. That's congestion, not a physical fault (which shows as input errors and CRCs)." },

/* ---------- 1.3 extras ---------- */
{ id:"i14", skill:"s-ipv4", obj:"1.3", type:"mcq", card:"rfc1918", sim:"private",
  q:"Which host address needs NAT to reach the internet?",
  opts:["8.8.4.4","172.20.5.5","1.1.1.1","64.233.160.10"], ans:1,
  why:"172.20.5.5 is inside 172.16.0.0/12, which is private (RFC 1918) and not routed on the internet." },
{ id:"i15", skill:"s-ipv4", obj:"1.3", type:"mcq", card:"hostcfg", sim:"dup",
  q:"Windows reports an IP address conflict. The PC has a static address inside the range the DHCP server hands out. Best fix?",
  opts:["Shorten the lease time","Exclude static addresses from the DHCP pool, or move the static outside it","Change the subnet mask","Disable DNS"], ans:1,
  why:"DHCP has leased the same address to another client. Keep statics out of the pool with exclusions." },
{ id:"i16", skill:"s-ipv4", obj:"1.3", type:"mcq", card:"hostcfg", sim:"wrongmask",
  q:"The LAN is 192.168.1.0/24 with gateway 192.168.1.1, but PC1 is set to 192.168.1.50 with mask <b>255.255.0.0</b>. PC1 can't reach 192.168.2.10 on another subnet behind the router. Why?",
  opts:["The gateway is wrong","PC1 thinks 192.168.2.10 is local, so it ARPs for it instead of using the gateway","192.168.1.50 is a broadcast address","Private addresses can't cross routers"], ans:1,
  why:"With /16, 192.168.2.10 looks like it's on PC1's own network, so PC1 never sends it to the gateway. Fix the mask." },
{ id:"i17", skill:"s-ipv4", obj:"1.3", type:"mcq", card:"blocksize", sim:"validhost",
  q:"A technician assigns <b>192.168.10.64/26</b> to a PC. What's wrong?",
  opts:["It's the broadcast address","It's the network address","It's a public address","Nothing, it's valid"], ans:1,
  why:"/26 has block 64, so .64 is the start of a subnet: the <b>network address</b>. Usable hosts are .65–.126." },
{ id:"i18", skill:"s-ipv4", obj:"1.3", type:"cli", card:"ifstatus", sim:"showbrief",
  q:"Quickly list every interface with its IPv4 address and up/down status.",
  prompt:"R1#", ans:["show ip interface brief"],
  why:"<code>show ip interface brief</code> (or <code>sh ip int br</code>) is the first command most engineers type." },
{ id:"i19", skill:"s-ipv4", obj:"1.3", type:"mcq", card:"masks", sim:"p2p",
  q:"Which prefix wastes the fewest addresses on a point-to-point router link?",
  opts:["/30","/31","/29","/24"], ans:1,
  why:"A <b>/31</b> has exactly two addresses, both usable on point-to-point links (RFC 3021). A /30 uses four addresses for two hosts." },

/* ---------- 1.4 extras ---------- */
{ id:"v13", skill:"s-ipv6", obj:"1.4", type:"mcq", card:"v6dhcp", sim:"v6size",
  q:"Your ISP assigns your site a <b>/48</b>. How many /64 subnets can you create?",
  opts:["256","4,096","65,536","16"], ans:2,
  why:"64 − 48 = 16 bits, and 2<sup>16</sup> = <b>65,536</b>. A /56 gives 256." },
{ id:"v14", skill:"s-ipv6", obj:"1.4", type:"mcq", card:"v6dhcp", sim:"raflags",
  q:"Router advertisements have <b>M=0</b> and <b>O=1</b>. How do hosts get their address and DNS server?",
  opts:["Stateful DHCPv6 for both","SLAAC for the address, stateless DHCPv6 for DNS","Static configuration","Link-local only"], ans:1,
  why:"M=0 means build your own address (SLAAC). O=1 means get <i>other</i> information, such as DNS, from DHCPv6." },
{ id:"v15", skill:"s-ipv6", obj:"1.4", type:"mcq", card:"v6dhcp", sim:"raflags",
  q:"Which RA flag tells hosts to get their address from a stateful DHCPv6 server?",
  opts:["O (other)","M (managed)","L (on-link)","R (router)"], ans:1,
  why:"<b>M = managed</b> address configuration: stateful DHCPv6 assigns and tracks the address." },
{ id:"v16", skill:"s-ipv6", obj:"1.4", type:"mcq", card:"v6dhcp", sim:"ndp",
  q:"What does IPv6 use instead of ARP to find a neighbour's MAC address?",
  opts:["DHCPv6","Neighbor Discovery (Neighbor Solicitation and Advertisement)","Reverse ARP","Router Solicitation only"], ans:1,
  why:"<b>NDP</b> uses ICMPv6 Neighbor Solicitation and Advertisement messages, sent to solicited-node multicast addresses." },
{ id:"v17", skill:"s-ipv6", obj:"1.4", type:"mcq", card:"v6dhcp", sim:"dad",
  q:"Before using a new SLAAC address, a host sends a Neighbor Solicitation asking for that address. Why?",
  opts:["To find the router","Duplicate Address Detection: to make sure no one else uses it","To get a DNS server","To renew a lease"], ans:1,
  why:"<b>DAD</b>: if anyone answers, the address is already taken and the host must not use it." },
{ id:"v18", skill:"s-ipv6", obj:"1.4", type:"cli", card:"slaac", sim:"v6brief",
  q:"List the IPv6 addresses and status of every interface.",
  prompt:"R1#", ans:["show ipv6 interface brief"],
  why:"<code>show ipv6 interface brief</code> shows each interface's link-local and global addresses." },
{ id:"v19", skill:"s-ipv6", obj:"1.4", type:"mcq", card:"v6dhcp", sim:"v6gw",
  q:"Which router address do IPv6 hosts normally use as their default gateway?",
  opts:["Its global unicast address","Its link-local address, learned from the RA","FF02::2","The DHCPv6 server's address"], ans:1,
  why:"RAs come from the router's <b>link-local</b> address, and hosts use that as the next hop." },
{ id:"v20", skill:"s-ipv6", obj:"1.4", type:"cli", card:"v6dhcp", sim:"v6ll",
  q:"Manually set this interface's link-local address to <b>FE80::1</b>, which makes gateways easy to remember.",
  prompt:"R1(config-if)#", ans:["ipv6 address fe80::1 link-local"],
  why:"<code>ipv6 address fe80::1 link-local</code> replaces the auto-generated EUI-64 link-local." },
{ id:"v21", skill:"s-ipv6", obj:"1.4", type:"mcq", card:"v6format", sim:"v6prefix",
  q:"A host is <code>2001:db8:acad:5:21a:2bff:fe3c:4d5e/64</code>. What is its subnet prefix?",
  opts:["2001:db8::/32","2001:db8:acad::/48","2001:db8:acad:5::/64","2001:db8:acad:5:21a::/80"], ans:2,
  why:"With /64, the first four hextets are the prefix, so <code>2001:db8:acad:5::/64</code>. The rest is the interface ID." },
{ id:"v22", skill:"s-ipv6", obj:"1.4", type:"cli", card:"slaac", sim:"v6auto",
  q:"Make this router interface get its own IPv6 address with <b>SLAAC</b> from an upstream router's RAs.",
  prompt:"R1(config-if)#", ans:["ipv6 address autoconfig"],
  why:"<code>ipv6 address autoconfig</code> makes the interface a SLAAC client." }
]
};
