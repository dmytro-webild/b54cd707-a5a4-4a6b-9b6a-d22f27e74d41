export type Chapter = {
  id: string;
  title: string;
  subtitle?: string;
  content: string[];
};

export type BookData = {
  id: string;
  title: string;
  author: string;
  genre: string;
  year?: string;
  imageSrc: string;
  imageAlt?: string;
  description: string;
  totalPages: number;
  rating: string;
  chapters: Chapter[];
};

export const BOOKS_CATALOG: BookData[] = [
  {
    id: "klasiket-shqiptare",
    title: "Klasikët Shqiptarë",
    author: "Naim Frashëri, Gjergj Fishta, Jeronim de Rada",
    genre: "Letërsi Shqipe • Romantizëm & Rilindje",
    year: "1886",
    imageSrc: "https://img.b2bpic.net/free-photo/ebook-reader-green-striped-background_58702-6488.jpg",
    imageAlt: "Ebook reader over green striped background",
    description: "Kryeveprat e letërsisë kombëtare shqiptare me poezi lirike, epike dhe histori frymëzuese të Rilindjes Kombëtare.",
    totalPages: 32,
    rating: "4.9 ★",
    chapters: [
      {
        id: "c1",
        title: "Bagëti e Bujqësi (Naim Frashëri)",
        subtitle: "Pjesa I: Dashuria për Atdheun",
        content: [
          "O malet e Shqipërisë e ju lisat e gjatë! Fusha të gjëra me lule, q'ju kam ndër mend dit' e natë! Ju bregore bukuroshe e ju lumënj të kulluar! Çuka, kodra, brinja, gërxhe dhe pyje të gjelbëruar!",
          "Do të këndoj bagëtinë që mbani ju e ushqeni, o meçetë e Shqipërisë, ku me mall e me dëshirë fluturon shpirti im. Tek ti o tokë e bekuar ku lindi fisi ynë i lashtë, çdo gur e çdo pemë tregon një histori trimërie e diturie.",
          "Kur perëndon dielli mbi kreshtat e larta të maleve dhe nata shtron velin e saj të argjendtë, tingujt e fyellit të blegtorëve dëgjohen anë e mbanë lugjeve. Është një këngë e paprerë dashurie për natyrën, për lirinë dhe për punën e ndershme.",
          "Mësoni o të rinj ta doni arsimin dhe librin, se dituria është drita e vetme që ndriçon rrugën e kombëve drejt përparimit dhe mirëqenies!"
        ]
      },
      {
        id: "c2",
        title: "Lahuta e Malcís (Gjergj Fishta)",
        subtitle: "Kënga I: Cubat e Vraninës",
        content: [
          "Zana, po, m'këndo nji kângë, si kâdhojshe ti n'at' kohë kur shqiptarët e lashtë luftonin për liri e nderë mbi shkëmbinjtë e egër të Malësisë!",
          "Në ato maja të larta ku shqiponjat ndërtojnë foletë e tyre, besa dhe burrëria ishin ligji i pandryshueshëm i jetës. Asnjë stuhie nuk ia uli kryet trupit të malësorit që mbronte vatrën e vet.",
          "Kjo histori i përket guximit të pashoq, respektit për mikun dhe dashurisë së palëkundur për truallin amë. Çdo faqe e kësaj epose tregon forcën e shpirtit shqiptar gjatë shekujve."
        ]
      },
      {
        id: "c3",
        title: "Këngët e Milosaos (Jeronim de Rada)",
        subtitle: "Kënga V: Dashuria dhe Natyra",
        content: [
          "Bota kishte ndërruar, uji i detit ishte kthjelluar si pasqyrë e kaltër nën rrezet e diellit të pranverës.",
          "Milosao shëtiste buzë bregut të detit Jon, duke menduar për fatin e atdheut të tij dhe për sytë e zinj të Rinës. Në ajër ndihej aroma e jargavanëve dhe dëgjohej valëzimi i lehtë i ujit.",
          "Dashuria për jetën dhe për vendlindjen ndërthuren në një harmoni unike poetike që ka frymëzuar breza të tërë lexuesish."
        ]
      }
    ]
  },
  {
    id: "letersi-per-femije",
    title: "Letërsi për Fëmijë",
    author: "Bedri Dedja, Tasim Gjokutaj, Odhise Grillo",
    genre: "Letërsi për Fëmijë • Përralla & Tregime",
    year: "2025",
    imageSrc: "https://img.b2bpic.net/free-photo/portrait-happy-young-girl-home_23-2148484041.jpg",
    imageAlt: "Portrait of happy young girl at home",
    description: "Tregime zbavitëse, përralla magjike dhe poezi plot ngjyra e mësime të vlefshme për lexuesit e rinj.",
    totalPages: 24,
    rating: "5.0 ★",
    chapters: [
      {
        id: "c1",
        title: "Aventurat e Lepurushit Bardhosh",
        subtitle: "Kapitulli 1: Udhëtimi në Pyllin e Yjeve",
        content: [
          "Na ishte njëherë në një pyll të gjelbër e të madh një lepurush i vogël me gëzof si bora, që e quanin Bardhosh. Bardhoshi kishte dy veshë të gjatë e kuriozë që dridheshin sa herë dëgjonte një tingull të ri.",
          "Një mëngjes me diell, ndërsa po mblidhte luleshtrydhe të kuqe pranë lumit të kristaltë, ai pa një flutur me krahë me shkëlqim ylbari. Flutura fluturoi me lehtësi mbi pemë dhe i tha: 'Eja Bardhosh, sot do të zbulojmë sekretin e Pyllit të Yjeve!'",
          "Bardhoshi këceu me gëzim dhe e ndoqi fluturën me hap të lehtë. Rrugës ai takoi iriqin gjilpërëgjatë, i cili i dhuroi një mollë të ëmbël të kuqe. Mësimi i parë i Bardhoshit ishte se ndihma dhe bujaria ndaj miqve e bën çdo udhëtim më të bukur."
        ]
      },
      {
        id: "c2",
        title: "Luani dhe Miu i Mençur",
        subtitle: "Kapitulli 2: Forca e Miqësisë",
        content: [
          "Një ditë prej ditësh, luani i fuqishëm, mbreti i pyllit, po flinte paqësisht nën hijen e një lisi të madh. Një miush i vogël me vrap kaloi mbi hundën e luanit dhe e zgjodhi nga gjumi.",
          "Luani e kapi miun me kthetrën e tij të madhe. 'Më fal o mbret!' - iu lut miushi. 'Më lër të lirë dhe një ditë unë do ta kthej këtë nder!' Luani qesh me të madhe: 'Ti një miush aq i vogël si do të më ndihmosh mua?' Por gjithsesi e la të lirë.",
          "Pas disa javësh, luani ra në rrjetën e gjahtarëve. Ai ulëriti me sa fuqi kishte. Miushi e dëgjoi ulërimën, vrapoi me shpejtësi dhe me dhëmbët e tij të mprehtë e rrejti rrjetën fije për fije. Luani u lirua dhe kuptoi se askush nuk është tepër i vogël për të bërë gjëra të mëdha."
        ]
      }
    ]
  },
  {
    id: "shkence-digjital",
    title: "Shkencë & Digjital",
    author: "Dr. Arben Hoxha, Prof. Elena Rama",
    genre: "Teknologji • Shkencë & Kërkim",
    year: "2026",
    imageSrc: "https://img.b2bpic.net/free-photo/close-up-laptop-stacked-books-spectacles-cup-wooden-shelf_23-2147956458.jpg",
    imageAlt: "Close-up of laptop; stacked books; spectacles and cup on wooden shelf",
    description: "Guidë e ilustruar mbi teknologjinë moderne, inteligjencën artificiale, eksplorimin e hapësirës dhe biologjinë digjitale.",
    totalPages: 45,
    rating: "4.9 ★",
    chapters: [
      {
        id: "c1",
        title: "Hyrje në Botën e Inteligjencës Artificiale",
        subtitle: "Kapitulli 1: Si Mendojnë Kompjuterët",
        content: [
          "Teknologjia digjitale dhe inteligjenca artificiale po revolucionarizojnë çdo fushë të jetës njerëzore — nga mjekësia me diagnostikim të saktë e deri te eksplorimi i planetëve të largët.",
          "Rrjetet neurale artificiale janë të ndërtuara mbi parime matematikore të frymëzuara nga truri i njeriut. Ato mësojnë duke analizuar miliona të dhëna dhe duke gjetur modele e rregullsi të padukshme për syrin njerëzor.",
          "Sot, çdo nxënës që mëson bazat e kodimit dhe të menduarit kritik fiton çelësin për të krijuar të ardhmen. Programimi nuk është thjesht shkrim kodi, por zgjidhje kreative e problemeve reale!"
        ]
      },
      {
        id: "c2",
        title: "Sekretet e Gjithësisë dhe Astrofizikës",
        subtitle: "Kapitulli 2: Nga Toka te Galaktikat e Largëta",
        content: [
          "Kur shikojmë qiellin e natës plot me yje, ne në të vërtetë po shikojmë prapa në kohë. Drita e yjeve më të largët ka udhëtuar për miliona vjet dritë për të arritur te sytë tanë.",
          "Teleskopët modernë hapësinorë si James Webb po na zbulojnë fotografitë më të qarta të lindjes së galaktikave të para dhe të planetëve që mund të mbajnë jetë.",
          "Eksplorimi i hapësirës na kujton se sa e çmuar dhe e brishtë është Toka jonë, shtëpia jonë e përbashkët në këtë univers pafund."
        ]
      }
    ]
  },
  {
    id: "letersi-boterore",
    title: "Letërsi Botërore",
    author: "Victor Hugo, Leo Tolstoy, William Shakespeare",
    genre: "Letërsi Botërore • Kryevepra të Përkthyera",
    year: "2024",
    imageSrc: "https://img.b2bpic.net/free-photo/office-supplies-letter-wooden-box-digital-tablet-gray-background_23-2148052585.jpg",
    imageAlt: "Office supplies; letter wooden box and digital tablet on gray background",
    description: "Romane me famë botërore, me përkthime mjeshtërore në gjuhën shqipe nga përkthyesit tanë më të mirë.",
    totalPages: 60,
    rating: "4.8 ★",
    chapters: [
      {
        id: "c1",
        title: "Të Mjerët (Victor Hugo)",
        subtitle: "Pjesa I: Jean Valjean dhe Shpresa",
        content: [
          "Në vitin 1815, M. Charles-François-Bienvenu Myriel ishte peshkop i Digne-s. Ai ishte një burrë rreth të shtatëdhjetave që zotëronte një mirësi të jashtëzakonshme e të palëkundur ndaj çdo njeriu në nevojë.",
          "Jean Valjean, një burrë që kishte vuajtur 19 vjet burgim të rëndë thjesht sepse kishte marrë një kafshatë bukë për fëmijët e uritur të motrës së tij, mbërriti në qytet me zemër të thyer e të mbushur me hidhërim.",
          "Kur peshkopi e priti në shtëpinë e tij me batanije të ngrohtë dhe bukë të freskët, pa e gjykuar kurrë, Jean Valjean përjetoi për herë të parë fuqinë e faljes dhe të mëshirës njerëzore. Kjo ngjarje i ndryshoi përgjithmonë jetën dhe e kthye atë në një mirëbërës të madh."
        ]
      },
      {
        id: "c2",
        title: "Hamleti (William Shakespeare)",
        subtitle: "Akti III: Monologu i Famshëm",
        content: [
          "Të rrosh a të mos rrosh — kjo është çështja: A është më e fisme në shpirt të vuash shigjetat e fatit të egër, apo të ngresh armët kundër një deti me mundime dhe t'u japësh fund atyre?",
          "Të vdesësh — të flesh — asgjë më tepër; dhe me një gjumë të thuash se po u japim fund dhimbjes së zemrës dhe mijëra tronditjeve natyrore që trashëgon carni ynë.",
          "Kjo analizë e thellë psikologjike mbi ndërgjegjen, drejtësinë dhe ekzistencën mbetet një nga arritjet më të mëdha të dramaturghisë botërore."
        ]
      }
    ]
  },
  {
    id: "poezi-dhe-art",
    title: "Poezi dhe Art",
    author: "Lasgush Poradeci, Dritëro Agolli, Ismail Kadare",
    genre: "Poezi Lirike • Art & Estetikë",
    year: "2025",
    imageSrc: "https://img.b2bpic.net/free-photo/still-life-books-versus-technology_23-2150063032.jpg",
    imageAlt: "Still life of books versus technology",
    description: "Koleksion poezish magjepsëse shqiptare, vizatime arti dhe meditime mbi bukuroshen e natyrës dhe shpirtit.",
    totalPages: 28,
    rating: "4.9 ★",
    chapters: [
      {
        id: "c1",
        title: "Vallja e Yjeve (Lasgush Poradeci)",
        subtitle: "Lirika e Pogradecit e Liqenit",
        content: [
          "Mbi liqenin e thellë e të qetë perëndon dielli i artë, ndërsa valët e lehta murmurijnë një këngë të lashtë magjepsëse.",
          "Yll i shuar, yll i fikur, që ndrit prapë mbi liqen! Shpirti im i përmmalluar te ti dritën sot e gjen. Në çdo varg të Lasgushit ndihet muzikaliteti i përsosur i gjuhës shqipe dhe ndjenja e thellë e estetikës.",
          "Poezia e tij është një udhëtim ndijor ku natyra, dashuria dhe përjetësia bëhen një me fjalën e shkruar."
        ]
      },
      {
        id: "c2",
        title: "Kur të jesh mërzitur shumë (Dritëro Agolli)",
        subtitle: "Poezi për Miqësinë dhe Librin",
        content: [
          "Kur të jesh mërzitur shumë, kujto librat që kemi lexuar bashkë, kujto ditët me diell pranë dritares kur fletët e librit hapeshin si krahë fluture.",
          "Libri është miku i vetëm që nuk të braktis kurrë, që të flet me urtësi dhe të dhuron botë të tëra imagjinate pa kërkuar asgjë mbrapsht.",
          "Hape faqen e radhës dhe lëre mendjen të udhëtojë lirshëm!"
        ]
      }
    ]
  },
  {
    id: "biografi-dhe-histori",
    title: "Biografi & Histori",
    author: "Prof. Skënder Anamali, Dr. Teuta Shala",
    genre: "Histori Kombëtare • Biografi & Dokumente",
    year: "2026",
    imageSrc: "https://img.b2bpic.net/free-photo/grandparent-learning-use-digital-device_23-2149093499.jpg",
    imageAlt: "Grandparent learning to use digital device",
    description: "Historia heroike e popullit shqiptar, figura të shquara kombëtare e ndërkombëtare dhe arkiva historike.",
    totalPages: 50,
    rating: "5.0 ★",
    chapters: [
      {
        id: "c1",
        title: "Gjergj Kastrioti Skënderbeu",
        subtitle: "Kapitulli 1: Heroi Kombëtar Shqiptar",
        content: [
          "Gjergj Kastrioti Skënderbeu (1405–1468) është figura më e ndritur e historisë së popullit shqiptar dhe një nga kreshnikët më të mëdhenj të Evropës Rilindëse.",
          "Për më shumë se një çerek shekulli, në krye të Lidhjes së Lezhës, ai mbrojti me sukses sovranitetin e Shqipërisë dhe parandaloi depërtimin e mëtejshëm të Perandorisë Osmane drejt Perëndimit.",
          "Strategjia e tij ushtarake, diplomacia e mençur dhe aftësia për të bashkuar të gjithë princërit shqiptarë nën një flamur të vetëm mbeten një simbol i papërsëritshëm i unitetit dhe lirisë."
        ]
      },
      {
        id: "c2",
        title: "Nënë Tereza — Jeta dhe Vepra",
        subtitle: "Kapitulli 2: Shenjtorja e Dashurisë",
        content: [
          "Anjezë Gonxhe Bojaxhiu, e njohur në të gjithë botën si Nënë Tereza, lindi në Shkup nga prindër shqiptarë dhe ia kushtoi tërë jetën e saj shërbimit ndaj njerëzve më të varfër e të braktisur.",
          "Fituese e Çmimit Nobel për Paqen në vitin 1979, ajo u bë një ambasadore e papërsëritshme e dashurisë, mëshirës dhe dinjitetit njerëzor në të katër anët e globit.",
          "Thënia e saj e famshme: 'Nëse nuk mund të ushqesh një mijë njerëz, ushqe vetëm një' mbetet një udhërrëfyes i madh për të gjithë njerëzimin."
        ]
      }
    ]
  }
];
