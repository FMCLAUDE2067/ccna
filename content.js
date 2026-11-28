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
version: "1.0.0",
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
  { id:"u1", title:"Foundations", sub:"How networks talk, cables, and addressing",
    skills:["s-models","s-cables","s-ipv4","s-subnet","s-ipv6"],
    planned:["1.2","1.5","1.6","1.7"] },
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
    gen:["v6short","eui64"],
    desc:"Address format, compression, address types, EUI-64 and SLAAC." }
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
    "<p>A Cisco router only sends RAs and routes IPv6 once <code>ipv6 unicast-routing</code> is enabled in global config. If hosts have only link-local addresses, check that first.</p>" }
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
  { id:"f21", obj:"1.4", f:"Unique local IPv6 prefix", b:"FC00::/7 (FD00::/8 in practice)" }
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
  whyOpt:{0:"Close, but the 7th bit hasn't been flipped (00 should become 02)."} }
]
};
