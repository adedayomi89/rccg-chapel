// ALL SITE CONTENT LIVES HERE. Edit this file to change text, times, leaders, accounts.
const SITE={
 name:"RCCG Chapel of Resurrection",zone:"Zone 9 Headquarters, LP6, Region 11",
 address:"Km. 38, Lekki-Epe Expressway, opp. Blenco Supermarket, Eputu, Ibeju-Lekki, Lagos state",
 phone:"+234 903 288 5403",youtube:"https://www.youtube.com/@hourofmercyprayer",facebook:"https://bit.ly/Hourofmercyfacebook",instagram:"#",
 services:[["Sunday Love Service","Sundays","8:00 AM"],["Digging Deep","Tuesdays","6:00 PM"],["Turning Point Hour","Wednesdays","11:00 AM"],["Faith Clinic","Thursdays","6:00 PM"]],
 word:{title:"Walk in Faith",ref:"Hebrews 11:1",verse:"Now faith is the substance of things hoped for, the evidence of things not seen.",body:"Faith is not just believing that God can, but trusting that He will. Trust in His timing, believe in His promises, and watch Him work wonders in your life.",by:"Pastor Alex Musa"},
 vision:"1. To make heaven. 2. To take as many people with us. 3. To have a member of RCCG in every family of all nations. To accomplish No. 1 above, holiness will be our lifestyle. To accomplish No. 2 and 3 above, we will plant churches within five minutes walking distance in every city and town of developing countries and within five minutes driving distance in every city and town of developed countries.",
 mission:"We are dedicated to building a community of believers who are passionate about Jesus Christ, committed to spiritual growth, and actively serving others. Through worship, discipleship, and outreach, we aim to transform lives and communities for the glory of God.",
 beliefs:[["The Bible","The inspired and infallible Word of God"],["Salvation","Through faith in Jesus Christ alone"],["Holy Spirit","The baptism and gifts of the Spirit"],["Eternal Life","The blessed hope of believers"],["Prayers","Communing with God through prayer"],["Love","Walking in love as Christ loved us"]]
};
const DEPTS=[
 {id:"choir",name:"Choir",c:"#e11d48",d:"Leading worship through music and songs of praise. Our choir ministry brings the congregation into God's presence through anointed worship.",leader:"Dcn. Israel Adeniyi",contact:"+2348064468003",meets:"Saturdays 3:00 PM",programs:[["Choir Rehearsal","Saturdays 3:00 PM","Weekly practice and vocal training"]],projects:[["Christmas Carol Service","Annual Christmas celebration with special songs","upcoming"],["Marathon Praise/Choir Concert","Recording our first worship album","upcoming"],["Choir Robe","Purchase of choir robes for all members of the department","ongoing"]]},
 {id:"sunday-school",name:"Sunday School",c:"#7c3aed",d:"Teaching and nurturing spiritual growth through Bible study. We equip believers with sound biblical knowledge.",leader:"Mrs. Sheke",contact:"+2348078535740",meets:"Last Sundays (after service)",programs:[["Adult Sunday School","Sundays 9:30 AM","In-depth Bible study for adults"],["YAYA Sunday School","Sundays 9:30 AM","In-depth Bible study for youth and young adults"]],projects:[["Quarterly Sunday School Review","General review of Sunday School classes for the quarter.","ongoing"],["Sunday School Manual","Developing comprehensive teaching materials","ongoing"]]},
 {id:"ushering",name:"Ushering",c:"#2563eb",d:"Welcoming and guiding worshippers with warmth and hospitality. Creating a conducive atmosphere for worship."},
 {id:"sanitation",name:"Sanitation",c:"#0d9488",d:"Maintaining the cleanliness and beauty of God's house. Ensuring our worship environment glorifies God."},
 {id:"children-teens",name:"Children and Teens",c:"#ea580c",d:"Nurturing the next generation in faith and values. Building strong Christian foundations in young hearts."},
 {id:"media",name:"Media",c:"#0891b2",d:"Spreading the gospel through modern technology and platforms. Amplifying God's message through sound, video and online."},
 {id:"follow-up",name:"Follow-up/Counselling",c:"#c026d3",d:"Reaching out to souls and nurturing new believers. Winning souls for Christ and discipling them."},
 {id:"house-fellowship",name:"House Fellowship",c:"#16a34a",d:"Coordinating the affairs of all the various house fellowship centres in the church."},
 {id:"rv",name:"Redeemed Volunteers (RV)",c:"#6366f1",d:"Ensuring order and dignity in church services. Managing VIP coordination and church protocols."},
 {id:"evangelism",name:"Evangelism",c:"#e11d48",d:"Coordinating all evangelistic programs of the church and managing crusades and outreaches."},
 {id:"training",name:"Training",c:"#7c3aed",d:"The training and education directorate of the church, facilitating training programs such as the Believers' Class."},
 {id:"nehemiah",name:"The Team Nehemiah",c:"#2563eb",d:"Details coming soon."}
];
const FELLOWSHIPS=[
 {id:"rmf",name:"The Redeemed Men Fellowship (RMF)",tag:"All married men",c:"#2563eb",d:"A brotherhood of married men committed to spiritual growth, family values, and community impact. We raise godly men who lead their families and communities.",leader:"Mr. Ajah",contact:"+2348062434874",programs:[["Monthly Meeting","1st Sunday of the month",""]]},
 {id:"rsf",name:"The Redeemed Sisters Fellowship",tag:"All married women",c:"#e11d48",d:"Empowering married women through faith, fellowship, and service to God and community. Building virtuous women after God's heart.",leader:"To be confirmed",contact:"",programs:[]},
 {id:"yaya",name:"Young Adults and Youths Affairs (YAYA)",tag:"Ages 20-40",c:"#ea580c",d:"Raising a generation of young people passionate about Christ and making a difference. Empowering youth to fulfil their God-given destiny.",leader:"Sis. Temitope Arowosafe",contact:"+2349055511133",desk:"Youth Pastor's Desk",programs:[["Monthly Meeting","1st Sunday of the month",""],["Zonal Youth Conference","20th March 2026","A heart-to-heart session with the Zonal Pastor on doctrines, principles and navigating youth life."],["ADULLAM","21st March 2026","A Zonal prayer program organised by the YAYA family featuring 6 hours of intense prayers and worship."],["Light UP Eputu","18th April 2026","An outreach with Market Storm, Medical Outreach, Welfare Packages, Barbing and Hair-dressing, Crusade."]]}
];
const PROGRAMS=[
 ["Sunday Love Service (2 Services)","Every Sunday","8:00 AM - 12:00 PM","Main Auditorium","Praise, worship, prayers and the Word of God"],
 ["Digging Deep","Every Tuesday","6:00 PM - 7:00 PM","Main Auditorium","Delve deeper into the Word for spiritual nourishment"],
 ["Turning Point Hour","Every Wednesday","11:00 AM - 1:00 PM","Main Auditorium","A mid-week service of prayer, praise and the Word"],
 ["Faith Clinic","Every Thursday","6:00 PM - 7:00 PM","Main Auditorium","Building and strengthening your faith through intensive prayer"],
 ["Hour of Encounter","2nd Saturday of the month","7:00 AM - 8:00 AM","Main Auditorium","A monthly prayer program to position ourselves for divine encounters"],
 ["Monthly Parish Vigil","Last Friday of the month","10:00 PM - 3:00 AM","Main Auditorium","A monthly prayer meeting"],
 ["Holy Ghost Service","First Friday of the month","10:00 PM","Redemption Camp","A night of power, miracles, and divine encounters"]
];
const GIVING=[
 {n:"Tithes",ref:"Malachi 3:10",c:"#e11d48",d:"Honor the Lord with your substance and with the first fruits of all your increase.",acct:"RCCG Chapel of Resurrection",no:"0047864582",note:"Tithe"},
 {n:"Offerings",ref:"Luke 6:38",c:"#ea580c",d:"Give, and it will be given to you: good measure, pressed down, shaken together, and running over.",acct:"RCCG Chapel of Resurrection",no:"0074864582",note:"Offering"},
 {n:"Church Building Project",ref:"1 Chronicles 29:9",c:"#0d9488",d:"Support the building and expansion of God's kingdom through our church building project.",acct:"RCCG Chapel of Resurrection Projects",no:"1799266509",note:"the appropriate"},
 {n:"Church Maintenance/Contribution",ref:"Ezra 7:27",c:"#7c3aed",d:"Church beautification, maintenance of facilities and general running of the church.",acct:"RCCG Chapel of Resurrection",no:"1909722642",note:"the appropriate"},
 {n:"Welfare Support",ref:"Deuteronomy 15:11",c:"#be185d",d:"Supporting the welfare of parishioners and those in need.",acct:"RCCG Chapel of Resurrection",no:"0725258526",note:"the appropriate"}
];
const HOUSES=[
 ["The Throne of Grace Centre","Address not verified","Awaiting verification","Bro. Barnabas Ekor Obi"],
 ["Divine Glory Centre","Address not verified","Awaiting verification","Mr. Lone Morgan"],
 ["Divine Grace and Mercy Centre","Fatai Street, off Eputu-Oribanwa road","Oribanwa","Dcn. Olamide Oladipupo"],
 ["House of Mercy Centre","Lagasa","Oribanwa","Bro. Adebayo Olatidoye"],
 ["Divine Grace Centre","Eputu","Eputu (II)","Sis. Benedicta Okolo"],
 ["House of Blessing Centre","Church Auditorium","Eputu","Bro. Benjamin"]
];
const PARISHES=[
 ["Sanctuary of the Faithful Parish","Sunview Estate, off Crown Estate, Sangotedo, Lagos state.","",""],
 ["Area 11 Headquarters (House of Triumph)","Bogije, Ibeju-Lekki, Lagos state.","Pastor Seun Babalola","Sundays 8AM; Tuesdays 6PM; Thursdays 6PM"],
 ["Area 19 Headquarters (Tabernacle of His Glory)","Back of BY Bar, Gbetu, Iwerekun Road, Awoyaya, Ibeju-Lekki","Pastor Ifedayo Enisan","Sundays 8AM; Tuesdays 6PM; Thursdays 6PM"]
];
SITE.hero={badge:"The Redeemed Christian Church of God",line:"A place of worship, transformation, and divine encounters. Join us as we experience God's power together."};
SITE.welcome={title:"Welcome to Our Church Family",text:"We are delighted to have you here! We believe in the transforming power of God's love. Whether you're seeking spiritual growth, community, or a place to worship, you've found your home."};
SITE.pages={departments:{t:"Our Departments",p:"Discover the ministries serving in our church and find where you can contribute your gifts."},fellowships:{t:"Our Fellowships",p:"Connect with others who share your journey of faith"},programs:{t:"Programs & Events",p:"Stay connected with our services, special programs, and upcoming events"},giving:{t:"Online Giving",p:"Support the work of God through your generous giving",verse:"Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver.",vref:"2 Corinthians 9:7"},altar:{t:"Altar Call",p:"Take a step of faith today. We're here to guide you on your spiritual journey."}};
SITE.watch={badge:"Live on YouTube",title:"Watch Our Services Live",sub:"Join us online for live worship services every Sunday and midweek programs",channelId:"UC7beFqk896PIX-J50CW-iTg"};
const DEVO=[{fellowship:"yaya",title:"Wisdom Is More Than Knowledge—it’s Character in Action",author:"Segun Ogunsunlade",date:"2026-01-31",body:`DAY 31 – PROVERBS 31

Proverbs 31 is famous for the woman it describes.
But the chapter isn’t just about gender.
It’s about living wisdom through action.
Too often, we admire knowledge, talent, or potential.
But life doesn’t reward potential—it rewards applied character.
Proverbs 31 forces the question:
“Is what I know actually shaping how I live?”

Proverbs 31:10–12:
“A wife of noble character who can find? She is worth far more than rubies. Her husband has full confidence in her and lacks nothing of value. She brings him good, not harm, all the days of her life.”
Verse 25:
“She is clothed with strength and dignity; she can laugh at the days to come.”
Verse 30:
“Charm is deceptive, and beauty is fleeting; but a woman who fears the Lord is to be praised.”
Notice the repeated principle: character, diligence, and reverence outweigh mere appearance or words.

Let’s unpack this.
Verse 10–12 highlights trustworthiness:
Wisdom produces reliability. People and systems depend on you.
It is not just what you know—it’s how consistently you do good.
Verse 25 illustrates inner confidence:
Strength and dignity come from preparation, discipline, and fear of the Lord—not superficial charisma.
Verse 30 drives the point home:
Fleeting charm fades.
Fleeting beauty fades.
But applied wisdom rooted in reverence and character lasts.
In short: knowledge without application is like a seed never planted.
Wisdom without action is ineffective.

Apply this to youth and emerging leaders today:
• You may have talent.
• You may have resources.
• You may know all the right principles.
But if you lack character, diligence, and integrity, your life will not flourish sustainably.
Social media clout can deceive.
Grades can impress.
Skills can open doors.
But life rewards trustworthy, disciplined, God-fearing action.

Here is today’s challenge:
1. Identify one area of life where knowledge has not translated into consistent action.
2. Commit to one practical step today to bridge that gap.
   o Could be a habit, a relationship, a responsibility.
3. Reflect tonight:
“Am I building a life that others can depend on because of my consistent character?”
Because wisdom is not theory.
It’s character in action, repeated daily.`}];
SITE.images={logo:"",hero:""};
SITE.pages.news={t:"Announcements",p:"Flyers, events and notices from the church"};
const ANN=[];
SITE.push={publicKey:""};
SITE.portal={label:"Sunday School",url:"https://rccgcore-exam.netlify.app/"};
