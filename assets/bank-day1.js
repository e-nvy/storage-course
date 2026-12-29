/* Day 1 question bank: review cards [question, answer] and quiz {q, o: options, a: index of right one, w: why} */
Object.assign(BANK,{
l1:{cards:[
['What four questions does every storage design answer?','Where does the data live? How do I reach it? How fast? How safe?'],
['Why do we need storage if we have memory?','Memory loses everything when power goes. Storage is persistent: it keeps data without power.'],
['What is latency?','The time for one read or write to go down to the storage and for the OK to come back.'],
['Block, file, object: the three pictures?','Block = numbered lockers. File = shared filing cabinet. Object = valet parking ticket.'],
['DAS, SAN, NAS, HCI?','DAS: disks in one server. SAN: shared array giving blocks over a dedicated network. NAS: a box sharing files over the normal network. HCI: every server brings disks and software pools them.'],
['Backup vs replication?','Backup keeps older copies so you can go back in time. Replication keeps a live twin at another site so you can keep running. Replication copies mistakes too.'],
['Is a snapshot a backup?','No. A snapshot lives inside the same system. If the box dies, the snapshot dies with it. It is the fastest undo, not a backup.'],
['What is an archive?','Old data moved out to cheap storage and kept for years. The original is removed. A backup is a copy; an archive is a move.'],
['1 TB is how many TiB?','About 0.91 TiB. TB counts in 1,000s, TiB counts in 1,024s. At PB scale the gap is 11%.'],
['A 10 Gbps link moves how many GB per second?','At most 1.25 GB/s. Networks count bits, storage counts bytes. Divide by 8.'],
['The four numbers you must get from a client?','Capacity, performance, availability (RPO and RTO), growth.'],
['Ransomware with admin rights: what survives?','Only a copy nobody can change or delete: an immutable or air-gapped copy.']],
quiz:[
{q:'A junior admin drops a database table by mistake at 11:00. The bank has synchronous replication to DR. What happens at DR?',o:['The table is still there at DR','The table is deleted at DR too, at 11:00','DR keeps yesterday\'s version','DR stops replication by itself'],a:1,w:'Replication copies every change, good or bad. You need a snapshot or a backup to get the table back.'},
{q:'Which sentence is true?',o:['A snapshot is a full backup because it is a second copy of the data','RAID protects the data against ransomware and deleted files','A snapshot lives in the same system as the data it protects','Replication lets you go back to the data as it was last week'],a:2,w:'Snapshots sit inside the same box. They are fast to restore from, but they die with the box.'},
{q:'A client asks for 500 TiB usable. Your vendor quote says 500 TB usable. Is it enough?',o:['Yes, they are the same','No, 500 TB is only about 455 TiB','Yes, 500 TB is about 550 TiB','It depends on the RAID level'],a:1,w:'1 TB = 0.909 TiB, so 500 TB is about 455 TiB. You are 45 TiB short.'},
{q:'What is the "latency" of a write?',o:['How much data is written each second','How many writes happen each second','The time until the OK for that write comes back','The time a disk takes to spin up'],a:2,w:'Latency is the round trip for one operation: down to the media and back with the OK.'},
{q:'Which type of storage gives a server a raw disk to manage by itself?',o:['Object','File','Block','Archive'],a:2,w:'Block storage hands over a raw volume (a LUN). The server puts its own file system on it.'},
{q:'In HCI such as Nutanix, where are the disks?',o:['In a separate storage array shared by all the nodes','Inside each server node, pooled by software','In the public cloud, reached over the internet','On tape'],a:1,w:'HCI has no separate array. Every node brings disks, and software joins them into one pool.'},
{q:'A 25 Gbps link can carry at most about...',o:['25 GB per second','3.1 GB per second','0.3 GB per second','200 GB per second'],a:1,w:'Divide bits by 8 to get bytes: 25 / 8 = 3.1 GB/s.'},
{q:'The client says only "we need 200 TB". Which inputs are you still missing?',o:['Nothing, capacity is enough','Performance, availability and growth','Only the brand they prefer','Only the rack space'],a:1,w:'Storage design needs four numbers: capacity, performance, availability (RPO/RTO) and growth.'}]},

l2:{cards:[
['Why is a hard disk slow at random I/O?','It has to move the arm (seek) and wait for the platter to turn. That takes milliseconds every time.'],
['IOPS of one 7.2K, 10K and 15K disk?','About 80, 130 and 180 IOPS. Remember 80 / 130 / 180.'],
['How do you calculate the IOPS of one hard disk?','1000 ÷ (average seek time + half a rotation), in milliseconds.'],
['SLC, MLC, TLC, QLC?','1, 2, 3 and 4 bits in each flash cell. More bits: cheaper and bigger, but slower and wears faster.'],
['Why does flash wear out?','Each erase damages the cell a little. Drives are rated in DWPD: drive writes per day over the warranty.'],
['SATA vs SAS vs NVMe?','They are the road between drive and controller. SATA and SAS have one queue. NVMe has up to 64,000 queues, built for flash.'],
['Typical latency: HDD, SAS SSD, NVMe SSD?','HDD 5 to 10 ms. SAS SSD under 1 ms. NVMe about 0.1 ms.'],
['Is tape dead?','No. It is the cheapest per TB, uses no power on the shelf, lasts decades and is offline by nature, which protects it from ransomware.'],
['LTO-9 capacity?','18 TB native, about 45 TB with 2.5:1 compression, per cartridge.'],
['Where is tape bad?','Random access. It must wind to the right place, which takes about a minute. It is for streams, not for live data.'],
['What is QLC flash replacing today?','7.2K hard disks, for big cheap capacity: backup targets, archives, file and object stores.'],
['What media for a core banking database?','NVMe flash (TLC). It needs the lowest, steadiest latency.']],
quiz:[
{q:'One 7.2K RPM hard disk gives roughly how many random IOPS?',o:['80','800','8,000','80,000'],a:0,w:'About 80. The arm and the spinning platter limit it. Remember 80 / 130 / 180 for 7.2K / 10K / 15K.'},
{q:'Why can a flash drive do tens of thousands of IOPS when a disk does about 100?',o:['Flash spins much faster than a disk, so the wait is shorter','Flash has no moving parts, so there is no seek and no waiting','Flash uses more power','Flash compresses the data, so there is less to read and write'],a:1,w:'Reading a flash cell is electric. Nothing moves, so each operation takes microseconds.'},
{q:'QLC flash compared with TLC flash is...',o:['Faster and longer-lasting, but more expensive per TB','Cheaper per TB and denser, but slower and wears sooner','The same speed and life, with a different connector','Only used in phones'],a:1,w:'QLC stores 4 bits per cell (16 charge levels). More data per cell, but harder to read and write.'},
{q:'What is the main reason NVMe is faster than SAS for flash?',o:['It runs at a higher voltage, so signals travel faster','It has thousands of parallel queues and less overhead','It only works with small drives','It compresses the data before sending it to the drive'],a:1,w:'SAS and SATA were designed for spinning disks with one queue. NVMe has up to 64K queues over PCIe.'},
{q:'A bank must keep statements for 10 years at the lowest cost, and wants one copy that is offline. Best fit?',o:['NVMe TLC flash','15K SAS disks','LTO tape','RAM'],a:2,w:'Tape is cheapest per TB, needs no power on the shelf and is offline by nature.'},
{q:'Why is tape a poor choice for a live database?',o:['It costs more per TB than flash, so it is kept for archives','It cannot store databases','It is sequential: finding one record means winding the tape','It loses its data when the library has no power'],a:2,w:'Tape is a stream. Random access takes seconds to minutes.'},
{q:'DWPD on an SSD spec sheet tells you...',o:['How many GB the drive can read per day at full speed','How many times you may fill the whole drive each day during the warranty','How many days the drive keeps its data without power','The power use'],a:1,w:'DWPD = drive writes per day. It is the endurance rating.'},
{q:'Which is the right order from fastest to slowest?',o:['HDD, NVMe SSD, tape','NVMe SSD, SAS SSD, HDD, tape','Tape, HDD, SAS SSD, NVMe SSD','SAS SSD, NVMe SSD, tape, HDD'],a:1,w:'NVMe about 0.1 ms, SAS SSD under 1 ms, HDD 5 to 10 ms, tape seconds to minutes.'}]}
});
