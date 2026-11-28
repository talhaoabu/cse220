/* ================== DATA ==================
   এই file এ সব link থাকে। শুধু এখানে edit করলেই website update হবে।
   নতুন link add করতে শুধু নিচের list এ একটা লাইন যোগ করো।
   [type, title, url, flags]
   type: yt | pdf | doc | mp4 | viz | folder | code | web
   url = null দিলে "Coming soon" দেখাবে
   flags: "p" = Paid Batch badge
=========================================== */
const D = id => `https://drive.google.com/file/d/${id}/view?usp=sharing`;
const G = id => `https://docs.google.com/document/d/${id}/edit?usp=sharing`;
const F = id => `https://drive.google.com/drive/folders/${id}?usp=sharing`;
const Y = id => `https://youtu.be/${id}`;

const KIND = {yt:"YouTube",pdf:"PDF",doc:"Google Doc",mp4:"Class Recording",viz:"Visualizer",folder:"Drive Folder",code:"Code",web:"Website"};
const ICON = {yt:"▶",pdf:"PDF",doc:"DOC",mp4:"REC",viz:"VIZ",folder:"DIR",code:"{ }",web:"WEB"};

const QUICK = [
  ["pdf","CSE220 Book","Data Structures & Elementary Algorithms",D("19Pw-xg4DAZepUkvE7kYMA-Cp0JwqcVwW")],
  ["folder","Midterm Questions","Past semester mid",F("1yS7p0RZNM9xA-uQVp0XpCTVWrAVLrcJ2")],
  ["folder","Mid Question Summer 2026","সর্বশেষ mid question",F("1XYOzKmdHVC8kmg_Gw9SzEhZvB1l-gnAp")],
  ["folder","Semester Final Questions","Past semester final",F("1uqacNfKuEOpaScDINmxE2WbmyAfolvyf")],
  ["folder","Past Lab Questions","Mid + Final",F("1w0x397DrVbDDMuRdYXyeZMG9P5LC1Ql6")],
  ["folder","Last Semester Quiz Questions","Paid Batch",F("1ln0A6zuiegTBs8pKRb94f6NGhL2m-kCf")],
  ["doc","Quiz Questions","Theory question এর class হয়ে গেছে",G("1l-K6mnJ-pN6S_-qnyd4JWfiH1cAJTiEJj08GhT3aUhQ")],
  ["folder","Lab Test 1 Question","Spring 26",F("15y0bI8uLcG5yByNqviEstnmcdwqPpCIn")],
];

const MID = [
 {id:"tc",title:"Time Complexity",sub:"Time & Space Complexity, Iterative analysis",
  groups:[
   ["Class",[
     ["yt","CSE220 Mid || All About Time & Space Complexity || Mid Term Question Solved",Y("JSbc_v8lI0E")],
     ["yt","Iterative Time Complexity || Practice sheet + Past semester question Solve",Y("fSIxOMc5UTE")],
   ]],
   ["Class Note",[
     ["pdf","Time Complexity 220.pdf",D("1xtD4Sq7RnTbqQWcZd2AOMrKvI5ytVcxw")],
     ["pdf","Time & Space Complexity Note",D("1agbhS4C7CHc_sCF8TUNjlL-O6u0YpkPO")],
   ]],
   ["Solution / Examples",[
     ["pdf","Time and Space Complexity Examples.pdf",D("11hpsjWBGCCGsjNHCooYby1iLV8zVQTDn")],
     ["pdf","Iterative Time Complexity Examples.pdf",D("1WeQ_8_cyT4Bw5yem50NVs5YHZnILIN1y")],
   ]],
  ],
  note:"প্রথম video টা দেখলেই অনেক কিছু clear হয়ে যাওয়ার কথা। Iterative class এ অনেকগুলো question solve করা আছে, যারা ভালো করে শিখতে চাও তারা class টা করে ফেলো। Solution PDF ও দেওয়া আছে।"},

 {id:"arr1",title:"1D Array (Linear Array)",sub:"Traverse, Shift, Rotate, Reverse, Two-Pointer",
  groups:[
   ["Class",[
     ["yt","Class-01 | Linear Array || BracU CSE220 || JAVA",Y("WuyqGnrmAAI")],
     ["yt","Class-02 | Linear Array || Lab Solution || Basic Array Problem",Y("9uSZJNz136E")],
   ]],
  ],
  summaries:[
   ["Class-01 এর সংক্ষিপ্ত summary",`<ol>
     <li><b>বেসিক ধারণা:</b> JAVA দিয়ে fixed size array তৈরি, indexing, আর loop দিয়ে traverse (access ও যোগফল বের করা)।</li>
     <li><b>Swapping:</b> Temporary variable দিয়ে array এর দুটো element এর জায়গা বদলানো।</li>
     <li><b>In-place Reverse:</b> Extra space ছাড়া <b>Two-Pointer</b> দিয়ে array উল্টানো।</li>
     <li><b>Shifting:</b> Element গুলোকে বামে (Left Shift) বা ডানে (Right Shift) সরানো, খালি ঘরে 0 বসানো।</li>
     <li><b>Rotation:</b> Element হারিয়ে না ফেলে ঘুরিয়ে আনা। Reverse trick দিয়ে O(N²) থেকে O(N) এ optimize করা।</li>
     <li><b>Sorting:</b> Bubble sort এর logic দিয়ে ছোট থেকে বড় ক্রমে সাজানো।</li></ol>
     <p><b>Home Task:</b> Shifting ব্যবহার করে array থেকে একটা নির্দিষ্ট element remove/delete করা নিজে চেষ্টা করো।</p>`],
   ["Class-02 এর সংক্ষিপ্ত summary",`<ol>
     <li><b>Shift ও Rotate (Left / Right):</b> Shift এ খালি index এ 0 বসে, Rotate এ element ঘুরে আসে (Right Rotate এ শেষেরটা শুরুতে চলে আসে)।</li>
     <li><b>Lab Problem 1: Merge Sorted Array:</b> দুটো sorted array merge করে একটা sorted array। Two-Pointer দিয়ে O(N) এ, ছোট element টা নতুন array তে বসিয়ে।</li>
     <li><b>Lab Problem 2: Container With Most Water (LeetCode 11):</b> শুরু আর শেষে দুটো pointer রেখে প্রতি ধাপে area হিসাব, যে পাশের দেয়াল ছোট সেই pointer ভিতরে সরাও। O(N)।</li></ol>`],
  ]},

 {id:"mat",title:"2D Array (Matrix)",sub:"Matrix operation, traversal, Lab 01",
  groups:[
   ["Lab Class",[
     ["yt","CSE220 Mid || Lab 01 || 2D Matrix 6 Problems Explanation and Solution",Y("09EPYUqGEzM")],
     ["yt","CSE220 Lab 01 Summary || 2D Matrix Study Notes + 10 Problems Simulation",Y("vi-jkx-0kio")],
     ["yt","ALL Lab Problem Solution Class",Y("DPkY2lWCAQI")],
   ]],
   ["Problem Solving Class",[
     ["yt","CSE220 MID Part 01 || 25+ Question Solved || 2D Array (Matrix) Operation",Y("8csnFJVqiGg")],
     ["doc","Matrix Problem Solving Class 2",G("148A5BEAz9Nvlke57nsYSd-BGXVQoiCsTfDOKR2527nY"),"p"],
     ["doc","2D Array Problem Solving Class for Midterm (2nd part, mid এর জন্য important)",G("10-jHCvjvijD30puyyCa-T7VkEbzbCHDUFob4w8L13Us"),"p"],
   ]],
   ["Class Note ও Code",[
     ["pdf","Matrix All Types.pdf",D("157BCbQYbVq45kfSh-v030tDin3ByqoX5")],
     ["pdf","Lab1_2D_Matrix_Study_Note.pdf",D("14IhD0nQi-kk6__E8zUNDqGFYCkw_6C7v")],
     ["code","GitHub: 2D Array Operation (25+) — class এর সব code","https://github.com/talhaoabu/CSE220-Talha-Explores/tree/main/2D-Array/2D_Array_Operation(25%2B)"],
   ]],
   ["Practice",[
     ["doc","Matrix Practice Problems",G("19SpfPg3jMf7yivx0U5bQvM4E5u3ZBKfU0dW0yNuS5uc")],
     ["pdf","Practice Problem Solution Guide.pdf",D("1_rmMPQseEob-0R_owq3gI4Qa-gdYCk3X")],
     ["viz","Practice Problem Visualization Website",D("1oO0bWs4tNiyNsOB-WBsKf6v7d-DmjOOW")],
     ["web","GFG: Top 50 Matrix / Grid Problems","https://www.geeksforgeeks.org/top-50-matrix-grid-coding-problems-for-interviews/"],
   ]],
  ],
  summaries:[["Playlist এর মূল video গুলো",`<ol><li>2D Arrays Demo (Introduction & Basics)</li><li>Matrix Multiplication</li><li>The State of Wakanda - 1 (Wave Traversal)</li><li>Spiral Traversal</li><li>Exit Point Of A Matrix</li><li>Rotate By 90 Degrees</li><li>Ring Rotate</li><li>The State of Wakanda - 2 (Diagonal Traversal)</li><li>Saddle Point</li><li>Search In A Sorted 2D Array</li></ol>`]],
  note:"GitHub এর code গুলো নিজের PC তে run করে দেখো। GFG list থেকে hard problem বাদ দাও, irrelevant মনে হলে skip করো। Spiral printing এর মতো class এ discuss করা pattern গুলো ভালো করে দেখো। একটা random pattern printing problem নিজে করো, তাহলে 2D array এর বিভিন্ন অংশে loop চালানো ভালো বুঝবে।"},

 {id:"sll",title:"Singly Linked List",sub:"Node, LL operations, Lab 02",
  groups:[
   ["Basic Class",[
     ["yt","CSE220 MID || Node and Linked List Theory Concept",Y("2CBed2sLm0c")],
     ["yt","CSE220 Mid || Singly LL Basic and It's Operations || LL Part 01",Y("usBOr6ZvaPc")],
   ]],
   ["Lab Class",[
     ["yt","Class-05 & 06 | Singly Linked List - Lab-01 Solution",Y("aWEQiQoUCzM")],
     ["yt","CSE220 Lab 02 Summary || Node & LL Study Notes + 15 Lab Problems Simulation",Y("wmB7nUnfIn4")],
     ["mp4","Lab Assignment Full Class",null],
   ]],
   ["Problem Solving Class",[
     ["yt","Linked List Problem Solving Class 1",Y("dXMh4IKKgdU")],
     ["mp4","Linked List Problem Solving Class 2",D("1MAx45AxtdDYLBR8NxUBXIiTavEYV0jWi"),"p"],
   ]],
   ["Class Note",[
     ["pdf","singly_linked_list_concepts.pdf",D("1BQ4UrP4harx8eAghRiBqg8cTWVin_zfW")],
   ]],
   ["Practice",[
     ["pdf","Singly Linked List Practice Problems.pdf",D("1tUz8Z3ezV3Z0TihVZqZYNd7npop46cQd")],
     ["pdf","Practice_Problem_Solution_Guide_SLL.pdf",D("1Rq3XDivjLvUSWBTrJr7c8mYbvsYql3N9")],
     ["viz","SLL Practice Solution Visualizer",D("12MG_IX_UNKZtOgTo-HMMT8p-YBIKJvDL")],
   ]],
  ]},

 {id:"dll",title:"Doubly Linked List",sub:"Doubly & Doubly Circular LL, Lab 02 Part 02",
  groups:[
   ["Basic Class",[
     ["doc","CSE220 Mid || Doubly Linked List & Doubly Circular Linked List",G("1ZZcgYQeLmZjwnKBfYcIntsDSaJqsYLHqinVdHugDodA"),"p"],
   ]],
   ["Lab Class",[
     ["yt","CSE220 MID || Lab 02 Part 02 - Doubly Linked List",Y("0J5MWDhat_0")],
     ["yt","Lab Assignment Class Summary",null],
     ["mp4","Lab Assignment Full Class",null],
   ]],
   ["Practice",[
     ["pdf","Doubly Linked List Practice Problems.pdf",D("1RjyQpvsgVUAup7YZsql-83SpdEDB1Y1a")],
     ["pdf","Practice_Problem_Solution_Guide.pdf (DLL)",D("1PP-ry78NflgujoHOUBX4WmxT7e7H9QPX")],
     ["viz","DLL Practice Solution Visualizer",D("1VzIhrugHZrks92Mrvtc6WxvDy-s-tk7J")],
   ]],
  ],
  note:"Doc link এ গেলে class টা পাবে। Paid batch এর student হলে request দাও, approve করে দেওয়া হবে।"},

 {id:"mcq",title:"MCQ ও Conceptual Class",sub:"Time Complexity, Matrix ও LL — 30+ conceptual question",
  groups:[
   ["Class",[["yt","CSE220 MID || Time Complexity, Matrix & LL (30+ Conceptual Question Solved)",Y("etwdVB7fSw0")]]],
   ["Note",[["pdf","30+ Conceptual Question Solved.pdf",D("1sue8og9OwQs6OpS7xivAqrV0L-fMgLy0")]]],
  ]},

 {id:"sq",title:"Stack & Queue",sub:"Secondary Data Structures, Lab 03 Part 02",
  groups:[
   ["Basic Class",[
     ["yt","CSE220 MID || Basic of Stack & Queue",Y("bCfU5DKckDA")],
     ["yt","CSE220 MID || Stack & Queue Basic + Problem Solving Class Overview",Y("FCtjka9xGSU")],
     ["doc","Stack & Queue Basic Class",G("1z2440w1--6FBLF_uCvWEGSXaMLM7_rV1L0v96rhIqgg"),"p"],
   ]],
   ["Lab Class",[["yt","Class-10 | Stack & Queue || Lab Solution",Y("euYRGoHH6Sw")]]],
   ["Problem Solving Class",[["doc","Stack & Queue Problem Solving Class",G("17sPMwKj-o5BpRuNLu558qAPwrQrTgm28nJZKNg5oCHI"),"p"]]],
   ["Class Note",[
     ["pdf","Stack & Queue Class.pdf",D("1dRf8EuTRDuixrAgntynUiHNCWsSeAN4H")],
     ["doc","Stack & Queue Paid Batch Resources",G("1ATCLgP2Ki5HHsqtiZkYlTBM49AzNOgrfNgLAUdNokNo"),"p"],
   ]],
   ["Practice",[
     ["doc","Stack & Queue Practice Problems (Set 1)",G("18d1_rsAdRDSNhUSTTO0d4hiLk9bdSDi7MScAKndnuMc")],
     ["doc","Stack & Queue Practice Problems (Set 2)",G("1osGbBtLQwmpdDMVaL5H2ZUEK9xkS2GJhBc-eF4fPsiM")],
     ["pdf","Practice_Problem_Solution_Guide.pdf (Stack & Queue)",D("1bhL4hMaWC5mozkleoZ62cuWGvzWD0v3A")],
     ["viz","Stack & Queue Practice Solution Visualizer",D("1C1sDgIG_mV-eCRBGFt4bByalo_Cna6gu")],
   ]],
  ]},

 {id:"hash",title:"Hashing",sub:"Hash Table, Lab 03 Part 01",
  groups:[
   ["Basic Class",[["yt","CSE220 MID || All About Hashing & it's Concept",Y("BDzP90GE3Kk")]]],
   ["Lab Class",[["yt","Class-11 | Hash Table || Lab Solution",Y("QSqaeC8Sgvw")]]],
   ["Problem Solving Class",[["doc","Hashing Problem Solving Class",G("1tokBQuBC9vBQe8kTApLeA2I1Y-kBey48EzSSAKuzupU"),"p"]]],
   ["Class Note",[["pdf","All About Hashing + Problem Solving Class.pdf",D("1RyUoCwn3LF9mcGHCYoHB-7PID1E0Y-6l"),"p"]]],
   ["Practice",[
     ["doc","Hashing Practice Problems",G("1Bv1I6ILTROE1jIM5HDZj3ZPkLChONObS0-vHMw3Exr8")],
     ["pdf","Hashing Practice Problems.pdf (Mid)",D("1PHHz8kKxY2eQmgle78OE1RxuFc9UkmxG"),"p"],
     ["doc","Hashmap Practice Sheet Analysis",G("1b6iJy42ii8zwe0n8l0bC6AFvDrIhHWnYuLZd66WiWho")],
     ["pdf","Hashing_Practice_Solution_Book.pdf",D("1HtQglu5CZXdyuGhbHpIM0vp3GE9KlI_-")],
     ["viz","Hashing Practice Solution Visualizer",D("1psUhi1wOknpo0IHPVd5YxTcjtnMxfd49")],
   ]],
  ]},
];

const FINAL = [
 {id:"fguide",title:"Final Guideline",sub:"Syllabus analysis ও 35/35 পাওয়ার উপায়",
  groups:[["Class",[["yt","CSE220 Final || Final Syllabus Analysis, Guidelines & How to Get 35/35",Y("3MJIh8qYJK0")]]]]},

 {id:"rec",title:"Recursion",sub:"Basic code, Lab 5, Practice Sheet 8",
  groups:[
   ["Basic Class",[
     ["yt","CSE220 Final || All About Recursion and 10+ Problem Solving",Y("26zH92SSK48")],
     ["pdf","Recursion Basic Class And Problem Solving.pdf (Class note)",D("1MAfuZnHVfQ5cbc0VcXu1aPBial-Ht9-G"),"p"],
   ]],
   ["Lab Class",[
     ["yt","Recursion Lab Solution (Demo)",Y("3zTqNRsaGqc")],
     ["mp4","Recursion Lab Solution (Full Class)",D("1NMHHz_8OKPC8d_9pJ7wxFOxvHmQM-qg-"),"p"],
   ]],
   ["Code ও Book",[
     ["doc","Recursion Basic Code & Problem Solving Code",G("1Am1huV8yMiYgw-sL1DwmqmSx8FEwvMyslKGAZVzu2OM"),"p"],
     ["pdf","Appendix_A_Recursion.pdf (Book)",D("14_-GNmiPlc6M9NIHali7VMxcMndG2-YG"),"p"],
   ]],
   ["Lab Assignment ও Practice",[
     ["doc","Lab 5 - Recursion.docx","https://docs.google.com/document/d/1RiqvJhaA7UVk6i-VrdWSBC6ve33p-5S3/edit?usp=sharing&ouid=108231338383260154894&rtpof=true&sd=true"],
     ["pdf","Practice Sheet 8 - Recursion.pdf",D("1D3biUA1ELSQjOBQiSeC5GoZLHKYKnRBR"),"p"],
   ]],
  ]},

 {id:"bt",title:"Binary Tree",sub:"Traversal, Types, Height, Depth, Mirror, Lab 4",
  learn:["Introduction to Binary Tree","Binary Tree Traversal (Preorder, Inorder, Postorder)","Types of Binary Tree","Implementation: Creation, Traversal, Height, Depth, Count, Mirror","Recursion দিয়ে Creation, Traversal, Depth, Level ও Types","Binary Tree Practice Problems implementation","Practice Sheet / Previous Question / Online Judge থেকে task solve"],
  groups:[
   ["Basic Class",[
     ["yt","CSE220 Final || Tree & Binary Tree and Problem Solving Approach with LeetCode Solution",Y("iCz4QJO8dlw")],
     ["pdf","Tree & BT Basic Class Paid.pdf (Class note)",D("1EuWz5CIuvtz7CYZbCf-p8C9hw9ejRgGh"),"p"],
   ]],
   ["Lab + Problem Solving Class",[
     ["mp4","CSE220 Final || Problem Solving & Lab Solution P1",D("1Ql2-2cdqydi49c9mS8dpDlq_E9euALXG"),"p"],
     ["mp4","CSE220 Final || BT Problem Solving & Lab Solution P2",D("1UtX0tWxouv3H6kwcm7pTCUpFQWr6obMM"),"p"],
     ["yt","Binary Tree Problem Solve 01 (Part 03)",Y("eRxrTVIv-7M")],
     ["mp4","CSE220 Final || BT Problem Solving Class 03",D("1gxu7jz11yeH-hpm_kz3FJOVrFUhULMAd"),"p"],
   ]],
   ["Code ও Book",[
     ["code","Binary Tree Basic Code",D("1sgBoB49IHMFI8DhMjyzQ6KydISxiWLkD")],
     ["pdf","Chapter_5 Tree and Binary Tree.pdf (Book)",D("1v_x58XahEEFb_vyh3OA6sdGqNE3dDR3b")],
   ]],
   ["Lab Assignment ও Practice",[
     ["pdf","Lab_4_Part1_Binary_Tree.PDF",D("1eZtRP8hR_dAZsvMk_GtOw6Fwh-CvVbGA")],
     ["pdf","Practice Sheet 9 - Tree.pdf",D("1zj_AB7mL9fmBaEjxd-pO-qP0j8VzL8xn")],
     ["doc","Binary Tree Practice Problems",G("1r8nN109ol-urtYIw9OkmoXOTNuvDbmFxrdo8ikqEAG0")],
     ["doc","Tree Problem Solving Way",G("1X7hcRBEyw41EySoxaFqDPHjxbEk4erJWrpgkT6hzBhw")],
   ]],
  ]},

 {id:"bst",title:"Binary Search Tree (BST)",sub:"Insert, Delete, Balancing, Search, Lab 7",
  learn:["Introduction to BST","BST Operations: Creation, Insertion, Removal","BST Balancing","BST Implementation","Creation, Insertion, Deletion, Balancing, Searching এর step-by-step simulation","সব BST Operation এর implementation"],
  groups:[
   ["Basic Class",[
     ["yt","CSE220 Final || All About Binary Search Tree & Final Question Solving Approach",Y("xVF3c3zyl7s")],
     ["pdf","BST Class Note.pdf",D("19ZptxFxycvZmataEdaFLHVlbv53IB3d9")],
   ]],
   ["Lab Class",[["mp4","CSE220 Final || BST Lab Problem Solution Class",D("1U28156p88X14xezXrLyuyhLT3wP1gXcM"),"p"]]],
   ["Problem Solving Class",[["yt","BST Problem Solving Class",null]]],
   ["Code ও Book",[
     ["code","Binary Search Tree Basic Code",D("1-wi1RrAnyuyDlAU9jUOGecq8A9OxoflR")],
     ["pdf","Chapter_5 Tree and Binary Tree.pdf (Book)",D("1v_x58XahEEFb_vyh3OA6sdGqNE3dDR3b")],
   ]],
   ["Lab Assignment ও Practice",[
     ["doc","Lab 7 - Binary Search Tree.docx","https://docs.google.com/document/d/1H2uQHr4HtS4B3Q2luU0N_qEDbNfTMzQq/edit?usp=sharing&ouid=108231338383260154894&rtpof=true&sd=true"],
     ["doc","Binary Search Tree Practice Problems",G("1yfuHbsgMF_di1hxyRO4e0LbJU3if26xr59ZyOqF7pl8")],
     ["pdf","Practice Sheet 9 - Tree.pdf",D("1zj_AB7mL9fmBaEjxd-pO-qP0j8VzL8xn")],
   ]],
  ]},

 {id:"heap",title:"Heap",sub:"Max Heap, Min Heap, Heap Sort",
  learn:["Introduction to Heap","Heap Operations: Creation, Insertion, Deletion","Heap Sort","Heap Implementation","Max Heap ও Min Heap এর operation এর step-by-step simulation","Heap Sort এর step-by-step simulation","সব Heap Operation এর implementation"],
  groups:[
   ["Basic Class",[
     ["yt","CSE220 Final || All About Heap & Problems Pattern",Y("UC55m2SRhO4")],
     ["yt","CSE220 Final || MaxHeap, MinHeap & HeapSort Part 01",Y("DtnImjIeVGA")],
     ["doc","Heap-Sort (Theory & Code) | Part 02",G("1GIPKOeCatK3ZXVuCmq0SDzNJYwY3NKuFV3fS3CTthW4"),"p"],
     ["pdf","Basic Class Of Heap & All Heap Resources.pdf (Class note)",D("1pjT3BU5hPeISOibDFrfELl9wCfCEftOk")],
   ]],
   ["Lab Solution",[
     ["pdf","Lab5_Heap_Complete_Guide_Bangla.pdf",D("15BuW7lc6MZPYALHPVzhNunlchZuy7nAR")],
     ["doc","Heap Lab Solution | Java",G("1Lmxi4ICsCEUYMrEcp4pjxDmrk67KdhKmn-OIens1i_I"),"p"],
   ]],
   ["Problem Solving Class",[["yt","CSE220 Final || যেভাবে Lab এবং Problem Solve করতে হয় Pattern Wise",Y("S8UXHTl2CaI")]]],
   ["Code ও Book",[
     ["doc","Heap Basic Code",G("16xvkBPwqcZg9grdAh5xZRQNJoF1_I06qtv6TAQ05i-w")],
     ["pdf","Chapter_6.pdf (Book)",D("1_1pncTnxUE9txto9IKPyfZ0opZPimZ0F")],
   ]],
   ["Practice",[
     ["doc","Heap Practice Problems",G("13U4cDt3PftXCFVi5OeUchvV2V4JFblnO6ZJ_xYym6TI")],
     ["pdf","Heap_Practice_Solving_Plan_Bangla.pdf",D("1pCzAN2Rvjym_D3vCSZ1dIB1prASrt_AQ")],
     ["pdf","Heap_Practice_Questions_and_Solutions_Bangla.pdf",D("13aeEkaQD_7H-g12p5xIy7U_WPqFgPok7")],
   ]],
  ]},

 {id:"graph",title:"Graph",sub:"Terminology, Types, Representation (Matrix & List), Lab 6",
  learn:["Introduction to Graph","Graph Applications","Graph Terminologies & Types","Graph Representation: Matrix & List","Graph Implementation"],
  groups:[
   ["Basic Class",[
     ["mp4","CSE220 Final || All about Graph and Graph Representation",D("1Wd8RLjjOApl09zJqtQar96FxWgr0Gq9M"),"p"],
     ["yt","Class-26 | Graph Basic & Representation (Theory + Code) | BFS & DFS (Code)",Y("hg359LiXKzA")],
   ]],
   ["Lab Class",[["mp4","CSE220 Final || Graph Lab Solution Class",D("1u5eEv6WJlRt8qaFio8cQYkbdxYPXMmvc"),"p"]]],
   ["Problem Solving Class",[
     ["mp4","Graph Problem Solving Class (8 Sep 2026)",D("1unDooIQ3FKQlXcePt_3fJGpbLRkZ10p1"),"p"],
     ["mp4","Graph Problem Solving Class (Part 2)",D("10hlGJpBKY5M_MXBsc5s_jNgT-7DCkEQ8"),"p"],
   ]],
   ["Code ও Book",[
     ["code","Graph Basic Code",null],
     ["pdf","Graph.pdf (Book)",D("1YmVvjJk0Ro0HQ9IhRyaZfktmF1SlE3vW")],
   ]],
   ["Lab Assignment ও Practice",[
     ["pdf","Lab_6_GRAPH.pdf",D("1Yx8tXw63Y_wYmGomk4_-Fhk98DS-YmPC")],
     ["pdf","Lab6_Graph_Complete_Guide_Bangla.pdf",D("1NpR-oZ0Kz8dcHThon2gjK4K4ctWarqBx")],
     ["doc","Graph Practice Problems",G("1vS0wd5dQdb2uS_LpV4tFarItO-yaIbbR_QLzvW7YK70")],
     ["pdf","Graph_Practice_Solving_Plan_Bangla.pdf",D("1M1esLXa4NVCzsAWBLyCDWyhAjghbN69s")],
     ["pdf","Graph_Solution_Book_Java.pdf",D("17IcZDLjRPP-4qMVq3KM5HEnKgCgLOPer")],
   ]],
  ]},

 {id:"gt",title:"Graph Traversal (BFS & DFS)",sub:"Breadth First Search, Depth First Search",
  learn:["Breadth First Search (BFS)","Depth First Search (DFS)","Graph Traversal algorithm এর step-by-step simulation","Graph Traversal algorithm এর implementation"],
  groups:[
   ["Class",[
     ["yt","Basic Class",null],
     ["mp4","Lab Problem Solution Class",null],
     ["mp4","Problem Solving Class",null],
   ]],
   ["Code ও Book",[
     ["code","Graph Traversal Basic Code",D("1dUMHEAgCR5jxCTNEL2GXTaXD6vsNi9Dl")],
     ["pdf","Graph.pdf (Book)",D("1YmVvjJk0Ro0HQ9IhRyaZfktmF1SlE3vW")],
   ]],
   ["Lab Assignment ও Practice",[
     ["pdf","Lab Assignment PDF",null],
     ["doc","Graph Practice Problems",G("1vS0wd5dQdb2uS_LpV4tFarItO-yaIbbR_QLzvW7YK70")],
   ]],
  ]},

 {id:"fqs",title:"Semester Final Question Solving",sub:"Tree, BST, Heap, Graph — past final question",
  groups:[
   ["Class",[["yt","CSE220 Final || Semester Final Question Solving Part 01 || Paid Batch",Y("eruGDbvC4vE")]]],
   ["Note",[["pdf","CSE220_Final_Tree_BST_Heap_Graph_Guide.pdf",D("16z2bsegXnIUaAH6Ni62Du3jY1AqMw2V1")]]],
   ["Question Bank",[
     ["folder","Semester Final Questions for CSE220",F("1uqacNfKuEOpaScDINmxE2WbmyAfolvyf")],
     ["folder","Past Lab Questions [MID + FINAL]",F("1w0x397DrVbDDMuRdYXyeZMG9P5LC1Ql6")],
   ]],
  ]},
];

/* Lab table: প্রতি cell এ [type,title,url,flags] এর list; খালি list = "—" */
const LABS = [
 {lab:"Lab 01",name:"2D Array (Matrix)",e:"m",
  a:[["pdf","Assignment PDF",null]],
  s:[["pdf","Lab1 2D Matrix Study Note",D("14IhD0nQi-kk6__E8zUNDqGFYCkw_6C7v")]],
  c:[["yt","6 Problems Solution",Y("09EPYUqGEzM")],["yt","Lab 01 Summary",Y("vi-jkx-0kio")],["yt","All Lab Problem Solution",Y("DPkY2lWCAQI")]],
  v:[["viz","Lab Problem Simulation",D("1jSShNMrSK7RcgU-osuhdnyP-xzxYNemn")]],
  p:[["doc","Matrix Practice Problems",G("19SpfPg3jMf7yivx0U5bQvM4E5u3ZBKfU0dW0yNuS5uc")]],
  ps:[["pdf","Practice Solution Guide",D("1_rmMPQseEob-0R_owq3gI4Qa-gdYCk3X")]],
  pv:[["viz","Practice Visualizer",D("1oO0bWs4tNiyNsOB-WBsKf6v7d-DmjOOW")]]},
 {lab:"Lab 02",name:"Singly Linked List",e:"m",
  a:[["pdf","Lab_2_Node_and_LinkedList",D("1ffF4mYhCZW5vPHSyjDpewtrWQ8wDLNl8")]],
  s:[["pdf","Lab2 LinkedList Guide",D("1Y8g_9SU-VoQI6Offrlm-bG8QBfEI_-SK")]],
  c:[["yt","Lab-01 Solution (Class 05-06)",Y("aWEQiQoUCzM")],["yt","Lab 02 Summary",Y("wmB7nUnfIn4")]],
  v:[["viz","Assignment Visualizer",D("1nI7OTotxReGIsGZZArGN3NwZSU9iy1Xx")]],
  p:[["pdf","SLL Practice Problems",D("1tUz8Z3ezV3Z0TihVZqZYNd7npop46cQd")]],
  ps:[["pdf","SLL Solution Guide",D("1Rq3XDivjLvUSWBTrJr7c8mYbvsYql3N9")]],
  pv:[["viz","Practice Visualizer",D("12MG_IX_UNKZtOgTo-HMMT8p-YBIKJvDL")]]},
 {lab:"Lab 02 Part 2",name:"Doubly Linked List",e:"m",
  a:[["pdf","Lab_2_Part2_Doubly_LinkedList",D("1h5wRytSruDyZk9TkumjFozbnZ7ujYh_U")]],
  s:[["pdf","Lab2 Part2 DLL Guide",D("1mEjDgYphQuDSGYGgn13Mjn7PY7j6TwSB")]],
  c:[["yt","Lab 02 Part 02 Class",Y("0J5MWDhat_0")]],
  v:[["viz","Assignment Visualizer",D("19NM2YaWOHV3FfIHOWJrf8oc-Fr2yClWk")]],
  p:[["pdf","DLL Practice Problems",D("1RjyQpvsgVUAup7YZsql-83SpdEDB1Y1a")]],
  ps:[["pdf","DLL Solution Guide",D("1PP-ry78NflgujoHOUBX4WmxT7e7H9QPX")]],
  pv:[["viz","Practice Visualizer",D("1VzIhrugHZrks92Mrvtc6WxvDy-s-tk7J")]]},
 {lab:"Lab 03 Part 1",name:"Hashing (Hash Table)",e:"m",
  a:[["pdf","HT_Lab_3_Part1",D("1_reyElHHvpOs6fe2mfEPvHQaf-1a1UJM")]],
  s:[["pdf","Hash Table Study Guide",D("1VO2xlJkTAy7rmOcr_mgYdBUfW8OuhbM7")]],
  c:[["yt","Class-11 Hash Table",Y("QSqaeC8Sgvw")]],
  v:[["viz","Assignment Visualizer",D("16ELzfOcpkxdF_uQJdL40okba8OJBsd_z")]],
  p:[["pdf","Hashing Practice Problems",D("1PHHz8kKxY2eQmgle78OE1RxuFc9UkmxG"),"p"],["doc","Hashing Practice (Doc)",G("1Bv1I6ILTROE1jIM5HDZj3ZPkLChONObS0-vHMw3Exr8")]],
  ps:[["pdf","Hashing Solution Book",D("1HtQglu5CZXdyuGhbHpIM0vp3GE9KlI_-")]],
  pv:[["viz","Practice Visualizer",D("1psUhi1wOknpo0IHPVd5YxTcjtnMxfd49")]]},
 {lab:"Lab 03 Part 2",name:"Stack & Queue",e:"m",
  a:[["pdf","Lab_3_Part2_Secondary_DS",D("1g0XYVyOHkysMIDF7nOM2dr_JVGJ8kyev")]],
  s:[["pdf","Lab3 Part2 Solution Book",D("1oFKze_A88sQzV6MbvYia94VXp7yAhpLR")]],
  c:[["yt","Class-10 Stack & Queue",Y("euYRGoHH6Sw")]],
  v:[["viz","Assignment Visualizer",D("1b0dFPkqqA86qxTRQH6h7yNPQARaQ3g7E")]],
  p:[["doc","Practice Problems (Set 1)",G("18d1_rsAdRDSNhUSTTO0d4hiLk9bdSDi7MScAKndnuMc")],["doc","Practice Problems (Set 2)",G("1osGbBtLQwmpdDMVaL5H2ZUEK9xkS2GJhBc-eF4fPsiM")]],
  ps:[["pdf","Practice Solution Guide",D("1bhL4hMaWC5mozkleoZ62cuWGvzWD0v3A")]],
  pv:[["viz","Practice Visualizer",D("1C1sDgIG_mV-eCRBGFt4bByalo_Cna6gu")]]},
 {lab:"Lab 04 Part 1",name:"Binary Tree",e:"f",
  a:[["pdf","Lab_4_Part1_Binary_Tree",D("1eZtRP8hR_dAZsvMk_GtOw6Fwh-CvVbGA")]],
  s:[],
  c:[["mp4","Lab Solution P1",D("1Ql2-2cdqydi49c9mS8dpDlq_E9euALXG"),"p"],["mp4","Lab Solution P2",D("1UtX0tWxouv3H6kwcm7pTCUpFQWr6obMM"),"p"]],
  v:[],
  p:[["pdf","Practice Sheet 9 - Tree",D("1zj_AB7mL9fmBaEjxd-pO-qP0j8VzL8xn")],["doc","BT Practice Problems",G("1r8nN109ol-urtYIw9OkmoXOTNuvDbmFxrdo8ikqEAG0")]],
  ps:[["doc","Tree Problem Solving Way",G("1X7hcRBEyw41EySoxaFqDPHjxbEk4erJWrpgkT6hzBhw")]],
  pv:[]},
 {lab:"Lab 05",name:"Recursion",e:"f",
  a:[["doc","Lab 5 - Recursion",`https://docs.google.com/document/d/1RiqvJhaA7UVk6i-VrdWSBC6ve33p-5S3/edit?usp=sharing&ouid=108231338383260154894&rtpof=true&sd=true`]],
  s:[],
  c:[["yt","Lab Solution (Demo)",Y("3zTqNRsaGqc")],["mp4","Lab Solution (Full)",D("1NMHHz_8OKPC8d_9pJ7wxFOxvHmQM-qg-"),"p"]],
  v:[],
  p:[["pdf","Practice Sheet 8 - Recursion",D("1D3biUA1ELSQjOBQiSeC5GoZLHKYKnRBR"),"p"]],
  ps:[],pv:[]},
 {lab:"Heap Lab",name:"Heap",e:"f",
  a:[["pdf","Assignment PDF",null]],
  s:[["pdf","Lab5 Heap Complete Guide (Bangla)",D("15BuW7lc6MZPYALHPVzhNunlchZuy7nAR")],["doc","Heap Lab Solution | Java",G("1Lmxi4ICsCEUYMrEcp4pjxDmrk67KdhKmn-OIens1i_I"),"p"]],
  c:[["yt","Pattern Wise Lab & Problem Solve",Y("S8UXHTl2CaI")]],
  v:[],
  p:[["doc","Heap Practice Problems",G("13U4cDt3PftXCFVi5OeUchvV2V4JFblnO6ZJ_xYym6TI")],["pdf","Solving Plan (Bangla)",D("1pCzAN2Rvjym_D3vCSZ1dIB1prASrt_AQ")]],
  ps:[["pdf","Questions & Solutions (Bangla)",D("13aeEkaQD_7H-g12p5xIy7U_WPqFgPok7")]],
  pv:[]},
 {lab:"Lab 06",name:"Graph",e:"f",
  a:[["pdf","Lab_6_GRAPH",D("1Yx8tXw63Y_wYmGomk4_-Fhk98DS-YmPC")]],
  s:[["pdf","Lab6 Graph Guide (Bangla)",D("1NpR-oZ0Kz8dcHThon2gjK4K4ctWarqBx")]],
  c:[["mp4","Graph Lab Solution Class",D("1u5eEv6WJlRt8qaFio8cQYkbdxYPXMmvc"),"p"]],
  v:[],
  p:[["doc","Graph Practice Problems",G("1vS0wd5dQdb2uS_LpV4tFarItO-yaIbbR_QLzvW7YK70")],["pdf","Solving Plan (Bangla)",D("1M1esLXa4NVCzsAWBLyCDWyhAjghbN69s")]],
  ps:[["pdf","Graph Solution Book (Java)",D("17IcZDLjRPP-4qMVq3KM5HEnKgCgLOPer")]],
  pv:[]},
 {lab:"Lab 07",name:"Binary Search Tree",e:"f",
  a:[["doc","Lab 7 - BST",`https://docs.google.com/document/d/1H2uQHr4HtS4B3Q2luU0N_qEDbNfTMzQq/edit?usp=sharing&ouid=108231338383260154894&rtpof=true&sd=true`]],
  s:[],
  c:[["mp4","BST Lab Solution Class",D("1U28156p88X14xezXrLyuyhLT3wP1gXcM"),"p"]],
  v:[],
  p:[["doc","BST Practice Problems",G("1yfuHbsgMF_di1hxyRO4e0LbJU3if26xr59ZyOqF7pl8")],["pdf","Practice Sheet 9 - Tree",D("1zj_AB7mL9fmBaEjxd-pO-qP0j8VzL8xn")]],
  ps:[],pv:[]},
];

const MID_EXAM = [
  ["folder","Midterm Questions",F("1yS7p0RZNM9xA-uQVp0XpCTVWrAVLrcJ2")],
  ["folder","CSE220 Mid Question Summer 2026",F("1XYOzKmdHVC8kmg_Gw9SzEhZvB1l-gnAp")],
  ["folder","Last Semester Quiz Questions",F("1ln0A6zuiegTBs8pKRb94f6NGhL2m-kCf"),"p"],
  ["folder","Lab Test 1 Question Spring26",F("15y0bI8uLcG5yByNqviEstnmcdwqPpCIn")],
];
const FINAL_EXAM = [
  ["folder","Semester Final Questions for CSE220",F("1uqacNfKuEOpaScDINmxE2WbmyAfolvyf")],
  ["folder","Past Lab Questions [MID + FINAL]",F("1w0x397DrVbDDMuRdYXyeZMG9P5LC1Ql6")],
  ["doc","Quiz Questions",G("1l-K6mnJ-pN6S_-qnyd4JWfiH1cAJTiEJj08GhT3aUhQ")],
  ["pdf","CSE220 Book",D("19Pw-xg4DAZepUkvE7kYMA-Cp0JwqcVwW")],
];

