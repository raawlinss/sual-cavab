document.addEventListener('DOMContentLoaded', () => {
    // Category configuration
    const categories = [
        { name: "Hamısı", icon: "📚", gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" },
        { name: "Random 25 Sual", icon: "🎲", gradient: "linear-gradient(135deg, #FA8BFF 0%, #2BD2FF 50%, #2BFF88 100%)" },
        { name: "Təsviri Statistika", icon: "📊", gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)" },
        { name: "Tədqiqat Etikası", icon: "⚖️", gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)" },
        { name: "Tədqiqat Dizaynı və Metodologiya", icon: "🔬", gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)" },
        { name: "Məlumat Toplama", icon: "📋", gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)" },
        { name: "Nümunə Seçimi", icon: "👥", gradient: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)" },
        { name: "Məlumat Analizi və Ölçmə", icon: "📊", gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)" },
        { name: "Akademik Yazı", icon: "✍️", gradient: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)" },
        { name: "SPSS və İrəli Statistika", icon: "📈", gradient: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)" }
    ];

    // Embedded categorized questions data
    const questionsData = [
        {
            "question": "Ədədi ortası ən böyük olan sıra hansıdır?",
            "answer": "34 .60.75.55",
            "category": "Təsviri Statistika"
        },
        {
            "question": "Kiçikdən böyüyə doğru düzülmüş sırada ortada duran ədədi təsviri statistikada necə adlanır?",
            "answer": "Median",
            "category": "Təsviri Statistika"
        },
        {
            "question": "Kodlama ilə bağlı qeyd olunanlardan hansı fikir doğrudur?",
            "answer": "Hamısı",
            "category": "Məlumat Analizi və Ölçmə"
        },
        {
            "question": "Hansı bənddə zaman ərzində dəyişəndə baş vərən dəyişməni göstərir?",
            "answer": "Heç biri",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Məlumatların analizi prosesinin birinci mərhələsi hansıdır?",
            "answer": "Məlumata ilkin baxış",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Məlumat analizində mənalı hissələrin adlanması prosesi məzmun analizində hansı konsepsiya ilə ifadə olunur?",
            "answer": "Kodlaşdırma",
            "category": "Məlumat Analizi və Ölçmə"
        },
        {
            "question": "........kəmiyyət tədqiqat metodunun əsas anlayışlarından biridir?",
            "answer": "Etibarlılıq",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Birdən çox məlumat toplama metodundan birlikdə istifadə yanaşması necə adlanır?",
            "answer": "Məlumat müxtəlifliyi",
            "category": "Məlumat Toplama"
        },
        {
            "question": "“7, 11, 23, 11, 7, 22, 29, 11, 17, 42” məlumat çoxluğunun modası qeyd olunanlardan hansıdır?",
            "answer": "11",
            "category": "Təsviri Statistika"
        },
        {
            "question": "Xülasə şəklində təqdim etmək və yenidən təşkil etmək üçün izləniləcək son addım hansıdır?",
            "answer": "Məlumat analizi",
            "category": "Akademik Yazı"
        },
        {
            "question": "OSI və OSIR neçənci ildə birləşib Tədqiqat Bütövlüyü Ofisi yaratdı?",
            "answer": "1992",
            "category": "Tədqiqat Etikası"
        },
        {
            "question": "Tədqiqat Etikası üzrə Amerika hökumətinin 1-ci təşkilatinin qısa adı necədir?",
            "answer": "OSİ",
            "category": "Tədqiqat Etikası"
        },
        {
            "question": "Tədqiqat Etikası üzrə Amerika hökumətinin 2-ci təşkilatinin qısa adı necədir?",
            "answer": "OSİR",
            "category": "Tədqiqat Etikası"
        },
        {
            "question": "Tədqiqat Etikası üzrə Amerika hökumətinin 2-ci təşkilatinin adı nədir?",
            "answer": "Elmi İnteqrasiya Təminatı Ofisi - Office of Scientific Integrity Review",
            "category": "Tədqiqat Etikası"
        },
        {
            "question": "Avropa Birliyinin Elm, Mühəndislik və İctimai Siyasət Komitəsi neçənci ildən fəaliyyətdədir?",
            "answer": "1989",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Avropa Birliyinin Elm, Mühəndislik və İctimai Siyasət Komitəsi qısaca necə adlnır?",
            "answer": "COSEPUP",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Tədqiqat Etikası üzrə Amerika hökumətinin 1-ci təşkilatinin adı nədir?",
            "answer": "Elmi Dürüstlük Ofisi (Office of Scientific Integrity)",
            "category": "Tədqiqat Etikası"
        },
        {
            "question": "Helsinki Bəyannaməsi nə ilə bağlıdır?",
            "answer": "İnsanlar üzərində bio-tibbi tədqiqatların beynəlxalq etik qaydaları (International Ethical Guidelines for Biomedical Research Involving Human Subjects) və",
            "category": "Tədqiqat Etikası"
        },
        {
            "question": "Nasistlərin apardığı tibbi araşdırmalara cavab olaraq etik qaydalar necə adlanıb?",
            "answer": "Nurenberg qaydalar",
            "category": "Tədqiqat Etikası"
        },
        {
            "question": "Nasistlərin apardığı tibbi araşdırmalara cavab olaraq neçənci ildə etik qaydalar hazırlanıb?",
            "answer": "1947",
            "category": "Tədqiqat Etikası"
        },
        {
            "question": "Göstərilənlərdən hansı Robert Kinq Mertonun mənəvi prinsiplərinə aiddir:",
            "answer": "Benjamin Barberin mənəvi prinsiplərindən biridir: ( 26 eyni)",
            "category": "Tədqiqat Etikası"
        },
        {
            "question": "Benjamin Barber neçə mənəvi prinsip əlavə edib?",
            "answer": "2",
            "category": "Tədqiqat Etikası"
        },
        {
            "question": "Robert Kinq Merton elmdə neçə mənəvi prinsipə riayət olunmasını vacib hesab edirdi?",
            "answer": "4",
            "category": "Tədqiqat Etikası"
        },
        {
            "question": "Tədqiqatın əvvəlində şəxslərə minnətdarlığın bildirilməsi..........",
            "answer": "Elm etikasının ünsürlərindən biridir",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Materiallarla təminatda iştirak tədqiqata həmmüəlliflik hüququnu qazanmaq üçün yetərlidirmi?",
            "answer": "Yetərli deyil",
            "category": "Tədqiqat Etikası"
        },
        {
            "question": "Texniki dəstəyin göstərilməsi həmmüəlliflik hüququnu qazanmaq üçün yetərsizdirmi?",
            "answer": "Bəli",
            "category": "Tədqiqat Etikası"
        },
        {
            "question": "Tədqiqata texniki dəstəyin göstərilməsi həmmüəlliflik hüququnu qazanmaq üçün yetərlidirmi?",
            "answer": "Yetərli deyil",
            "category": "Tədqiqat Etikası"
        },
        {
            "question": "Tədqiqatın maliyyələşdirilməsi həmmüəlliflik hüququnu qazanmaq üçün yetərlidirmi?",
            "answer": "Yetərli deyil",
            "category": "Tədqiqat Etikası"
        },
        {
            "question": "Tədqiqatın konsepsiyasında Harvard Universiyteti tələblərindən biridir:",
            "answer": "tədqiqat hesabatında (məqalədə, dissertasiyada və s.) hər bir həmmüəllifin intelektual payı (tədqiqatın konsepsiyasında, strukturunda, nəticələrdə və ya onların interpretasiyasında) dəqiq göstərilməlidir.",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Müşahidə metodunun zəif cəhəti qeyd olunanlardan hansıdır?",
            "answer": "Hamısı",
            "category": "Məlumat Toplama"
        },
        {
            "question": "Uğurlu fokus qrupunun yaradılması üçün əsasşərtlər aşağıda qeyd olunanlardan hansıdır?",
            "answer": "Hamısı",
            "category": "Məlumat Toplama"
        },
        {
            "question": "Gizli müşahidəni tədqiqatçını başqa məlumat toplama metodlarından riskli edən amil nədir?",
            "answer": "Hamısı",
            "category": "Məlumat Toplama"
        },
        {
            "question": "Keyfiyyət tədqiqatının ilk xüsusiyyəti hansıdır?",
            "answer": "Hamısı",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Keyfiyyət araşdırmalarının əhəmiyyətinin artmasının səbəblərinə aid oan bənd hansıdır?",
            "answer": "Keyfiyyət araşdırmaları daha ucuz başa gəlir",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "İstənilən məlumatı iddia edən şəxsin vəziyyətindən asılı olmayaraq qiymətləndirilmə hansı etik prinsiplərə aiddir?",
            "answer": "Obyektivlik",
            "category": "Tədqiqat Etikası"
        },
        {
            "question": "Tədqiqat hesabatının hazırlanmasında aydınlıq tələbinin məzmunu hansı bənddə göstərimişdir?",
            "answer": "Yazıda məntiq qanunlarına məntiqi ardıcıllığa riayət edilməsi",
            "category": "Akademik Yazı"
        },
        {
            "question": "Tədqiqat hesabatının yazılmasında riayət edilməli oan təəbərə aid olmayan bənd hansıdır?",
            "answer": "Zənginlik",
            "category": "Akademik Yazı"
        },
        {
            "question": "Hansı fikir yaxşı tərtib olunmuş akademik yazının xüsusiyyətini özündə əks etdirmir?",
            "answer": "-  Çox müəllifli olması",
            "category": "Akademik Yazı"
        },
        {
            "question": "Planlaşdırılmış effektiv yazı göstərilən hansı xüsusiyyətləri özündə cəmləşdirir?",
            "answer": "Hamısı",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Tədqiqat hesabatının yazılmasında hansı tələblərə riayət olunması tövsiyyə edilir?",
            "answer": "Hamısı",
            "category": "Akademik Yazı"
        },
        {
            "question": "Tədqiqatın metod bölməsi ilə bağlı aşağıdakı hansı fikir doğru deyil?",
            "answer": "Tədqiqatın reallaşması üçun Hipotezlərin müəyyənləşdirilməsi",
            "category": "Akademik Yazı"
        },
        {
            "question": "Xülasədə aşağıdakı məlumatların hansının göstəriməsinə ehtiyac yoxdur?",
            "answer": "Hansı müəlliflərin nəticələrinden istifadə edilmişdir",
            "category": "Akademik Yazı"
        },
        {
            "question": "Tədqiqat hesabatının vacib hissələrinə aid olmayanı hansıdır?",
            "answer": "Təqvim plan",
            "category": "Akademik Yazı"
        },
        {
            "question": "Göstərilən hansı xüsusiyyət \"Beyin fırtınası\" ilə bağlı deyil?",
            "answer": "Digər müəlliflərlə birgə fəaliyyeti hədəfləməkdədir",
            "category": "Akademik Yazı"
        },
        {
            "question": "Akademik yazı ilə tədqiqatçı hansı bacarıqları əldə edir?",
            "answer": "Hamısı",
            "category": "Akademik Yazı"
        },
        {
            "question": "Akademik yazı formatlarının xüsusiyyətləri ilə bağlı əks olunan fikirlərdən hansı doğru deyil?",
            "answer": "Nəticə hissəyə ehtiyac duyulmur",
            "category": "Akademik Yazı"
        },
        {
            "question": "Orfoqrafiya, üslub və qrammatika qaydalarını gözləməyə o qədər də ehtiyac olmayan yazı növü hansıdır?",
            "answer": "Şəxsi məzmunlu yanaşma",
            "category": "Akademik Yazı"
        },
        {
            "question": "Akademik yazı ilə şəxsi məzmunlu yazışmanın əsas fərqi nədən ibarətdir?",
            "answer": "Konkret yazı strukturu tələb olunmur",
            "category": "Akademik Yazı"
        },
        {
            "question": "Asan nümunə kütləsi ilə bağlı aşağıdakı fikirlərdən hansı doğru deyil?",
            "answer": "Hər kəs qoşula bilməz",
            "category": "Nümunə Seçimi"
        },
        {
            "question": "Hansı əsas kütlədəki işçilərin sayı nümunə kütləsinin böyüklüyünə bölünür və buradan K meyarı alınır?",
            "answer": "Sistematik nümunə kütləsi",
            "category": "Nümunə Seçimi"
        },
        {
            "question": "Nümunə kütləsinin seçilməsinin qeyri-ehtimallı üsullarına aid olan bənd hansıdır?",
            "answer": "Kvota seçmə üsulu",
            "category": "Nümunə Seçimi"
        },
        {
            "question": "Hansı nümunə kütləsinin ehtimallara əsaslanan seçmə metodudur?",
            "answer": "Sistematik nümune kütləsi",
            "category": "Nümunə Seçimi"
        },
        {
            "question": "Nümunə kütləsinin dizayn prosesinə aid olmayan bənd hansıdır?",
            "answer": "Hipotezininn müəyyən edilməsi",
            "category": "Nümunə Seçimi"
        },
        {
            "question": "Nümunə kütləsinin seçimində aşağıdakı meyarlardan hansının istifadə edilməsi tövsiyyə olunmur?",
            "answer": "Qısa ifadə edilməsi imkanı",
            "category": "Nümunə Seçimi"
        },
        {
            "question": "Məhdudiyyətlər qoyulmadan müəyyən olunan əsas kütlə necə adlanır?",
            "answer": "İdeal kütlə",
            "category": "Nümunə Seçimi"
        },
        {
            "question": "Tədqiqatçının qabiliyyətləri və imkanları kimi meyarlarla məhdudlaşan əsas kütlə hansıdır?",
            "answer": "Real kütlə",
            "category": "Nümunə Seçimi"
        },
        {
            "question": "Əsas kütlənin düzgün müəyyən edilməsi nə üçün əhəmiyyətlidir?",
            "answer": "Əsas keyfiyyət meyarlarından biridir",
            "category": "Nümunə Seçimi"
        },
        {
            "question": "Nümunə kütləsinin “reprezentativliyi” dedikdə nə başa düşülür?",
            "answer": "Əsas kütləni təmsil etmək gücü",
            "category": "Nümunə Seçimi"
        },
        {
            "question": "Əsas kütlə ilə bağlı qeyd olunan hansı fikir doğru deyil?",
            "answer": "Yalnız 1 növü mövcuddur",
            "category": "Nümunə Seçimi"
        },
        {
            "question": "Nümunə ölçüsünə təsir edən amillərə aşağıdakılardan hansıları aid edə bilərik?",
            "answer": "Hamısını",
            "category": "Nümunə Seçimi"
        },
        {
            "question": "Əldə edilən məlumatların doğruluğunu təmin etmək üçün aşağıdakı hansı şərtlərə riayət etmək lazımdır?",
            "answer": "Hamısını",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Kateqoriyalı şkala ilə bağlı qeyd olunan hansı fikir doğru deyil?",
            "answer": "Cüt şkalaya aiddir",
            "category": "Məlumat Analizi və Ölçmə"
        },
        {
            "question": "Göstərilən nümunə hansı şkalaya aiddir? Məhsul alarkən bu xüsusiyyətlərdən hansı daha əhəmiyyətlidir?",
            "answer": "2li müqayisəli şkala",
            "category": "Məlumat Analizi və Ölçmə"
        },
        {
            "question": "Təsadüfi xətanın xüsusiyyətlərinə aid olmayan bənd hansıdır?",
            "answer": "Topladığımız məlumat ölçmək istədiyimiz anlayışı əks etdirmədikde sistematik səhv baş verir",
            "category": "Məlumat Analizi və Ölçmə"
        },
        {
            "question": "Ölçmənin etibarlılığı ilə bağlı hansı fikir doğru qeyd olunmamışdır?",
            "answer": "Fərqli şərtlərdə fərqli nəticə verirsə etibarlıdır",
            "category": "Məlumat Analizi və Ölçmə"
        },
        {
            "question": "Tədqiqat üçün ən keyfiyyətli informasiya bazasını formalaşdırmağa imkan verən ölçmə səviyyəsi hansıdır?",
            "answer": "Nisbi",
            "category": "Məlumat Analizi və Ölçmə"
        },
        {
            "question": "Ordinal ölçməsinin xüsusiyyətlərinə aid olmayan bənd hansıdır?",
            "answer": "Seçmə amillərində vaciblik dərəcəsinin ortadan qalxması",
            "category": "Məlumat Analizi və Ölçmə"
        },
        {
            "question": "Hansı ölçmə səviyyəsinə aiddir?",
            "answer": "Nominal",
            "category": "Məlumat Analizi və Ölçmə"
        },
        {
            "question": "Tədqiqat metodları kontekstində mövcud olan ölçmə növlərinə aid olmayan bənd hansıdır?",
            "answer": "Kateqoriyalı",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Təbii müşahidənin xüsusiyyətlərinə aid olmayan bənd hansıdır?",
            "answer": "Tədqiqatçı müşahidə olunacaq vəziyyət yaradır ve subyektlərə etməli olduqları işi izah edir",
            "category": "Məlumat Toplama"
        },
        {
            "question": "Ümumi bir sahədə olan məlumatları açıqlamaq müsahibənin hansı növünə aiddir?",
            "answer": "Qeyri- rəsmi müsahibələr",
            "category": "Məlumat Toplama"
        },
        {
            "question": "Müsahibənin üstün cəhətərin aid olmayan bənd hansıdır?",
            "answer": "Vaxt azlığı",
            "category": "Məlumat Toplama"
        },
        {
            "question": "Müsahibə metodunun ən zəif tərəfi nədir?",
            "answer": "Subyektivliyin ve qərəzin yüksəlməsi ehtimalı",
            "category": "Məlumat Toplama"
        },
        {
            "question": "Mövcud Məlumatların mənfi cəhətlərinə aid olan bənd hansıdır?",
            "answer": "Hamısına aiddir",
            "category": "Məlumat Toplama"
        },
        {
            "question": "Xarici məlumat mənbələri ilə bağlı qeyd olunan fikirdən hansı doğru deyil?",
            "answer": "İstənilən mövzu üzre istifadəyə tam yararlı olurlar",
            "category": "Məlumat Toplama"
        },
        {
            "question": "Təşkiatın daxili məumat mənbələrinə hansı aid deyil?",
            "answer": "Beynəlxalq internet resursları",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Mövcud məlumatların etibarlılığını yoxlamaq üçün cavablandırılmalı olan suallara aid olmayan bənd hasıdır?",
            "answer": "İlin məlumatların toplanmasının dəstəklənməsi",
            "category": "Məlumat Toplama"
        },
        {
            "question": "Mövcud məlumatların mənfi cəhətinə aid olmayan bənd hansıdır?",
            "answer": "Bir qayda olaraq yeni məlumatlardır",
            "category": "Məlumat Toplama"
        },
        {
            "question": "Tədqiqat planında cavabandırılması zəruri olmayan sual hansıdır?",
            "answer": "Hansı nəşriyyatda dərc olunacaq",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "İlkin məlumatların üstün cəhətlərindən biri doğru qeyd olunmamışdır?",
            "answer": "Məlumat rəqiblərdən gizlin saxlanılır",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Məlumat mənbələri ilə bağlı qeyd olunan fikirlərdən hansı doğru deyildir?",
            "answer": "Yalnız 1 metoddan istifade etməlidi",
            "category": "Məlumat Toplama"
        },
        {
            "question": "Mənbələrin hazırlanması zamanı ən çox hansı məqamlara diqqət etmək lazımdır?",
            "answer": "Hamısına",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Tənqidi mənbə araşdırması ilə bağlı aşağıdakı fikirlərdən hansı doğru deyil?",
            "answer": "Yalnız doktorantura mərhələsində başlanılır",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Keşfedici araşdırmalar dedikdə qeyd olunan fikirlərdən hansı başa düşülməkdədir?",
            "answer": "Mənbələrin ətraflı araşdırılması müzakirə aparılması",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Eksperimental tədqiqatla bağlı qeyd olunan fikirlərdən hansı doğru deyildir?",
            "answer": "Nəticəsi empirik şəkildə sınanmaya bilər",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Şərhi yanaşma ilə bağlı hansı fikir doğrudur?",
            "answer": "İnsanların həqiqətləri anlamağa çalışması",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Hipotezin növləri ilə bağlı hansı fikir doğru deyildir?",
            "answer": "Mütleq doğrulanmalıdır",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Hipotezin xüsusiyyətləri hansı bənddə doğru qeyd olunmuşdur?",
            "answer": "Hamısı",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Hipotezlə bağlı qeyd olunan fikirlərdən hansı doğru deyilir?",
            "answer": "Arqumentlə əsaslandırılmasına və sınaqdan keçirilməsinə ehtiyac duyulmaması",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Mənbələrin araşdırılması üçün ümümi yanaşmalardan hansı doğru deyil?",
            "answer": "Müzakirəyə ehtiyac duyulmadan Metodun qəbul edilməsi",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Ədəbiyyatın nəzərdən keçirilməsi ilə bağlı qeyd olunan fikirlərdən hansı doğru deyil?",
            "answer": "Elmi tənqidi inkar edir",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Aşağıda qeyd olunlardan hansı problemin həll edilməsi üçün istifadə edilmiş yanaşmalar barədə təsəvvürü formalaşdırır?",
            "answer": "Tədqiqat strategiyası",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Ədəbiyyat araşdırmasının əsas məqsədi nədir?",
            "answer": "Məlumat əldə etmək",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Tədqiqat təklifinin məzmununa aid olan bənd hansıdır?",
            "answer": "Hamısı",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Tədqiqatın məqsədini ifadə edərkən istifadə olunması tövsiyyə edilməyən bənd hansıdır?",
            "answer": "Nəzəriyyənin təsdiqi və ya inkarı üçün yeni faktlar tapmaq",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Tədqiqat mövzusunun müəyyənləşdirilməsi zamanı yoxlama sualları siyahısına daxil olmayan bənd hansıdır?",
            "answer": "Ahəng qanuna riayət olunur mu",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Tədqiqatın keyfiyyət meyarlarına aid olmayan bənd hansıdır?",
            "answer": "Tədqiqatçının qabiliyyət ve imkanlarının uyğunluqu",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Tədqiqat mövzusunun dəqiqləşdirilməsində istifadə olunan meyarlara aid olan bənd hansıdır?",
            "answer": "Hamısı",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Tədqiqat mövzusunun müəyyən ediməsində tədqiqatçının hansı xüsusiyyəti əhəmiyyət kəsb edir?",
            "answer": "Tədqiqatçının elmi maraq dairəsi",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Sistemli məlumat toplama və analiz prosesi elmdə necə adlanır?",
            "answer": "Tədqiqat aparmaq",
            "category": "Məlumat Toplama"
        },
        {
            "question": "Tədqiqat prosesində öndə gələn mərhələ hansı bənddə göstərilmişdir?",
            "answer": "Məqsədin müəyyənləşdirilməsi",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Elmi tədqiqatın təsnifat əamətlərinə aid omayan bənd hansıdır?",
            "answer": "Aktuallığına görə",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Tədqiqat metodu seçimində cavablandırılacaq suallara aid olmayan bənd hansıdır?",
            "answer": "Məlumatları hardan tapacaqsız",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Hansı bənddə tədqiqatçının motivasiyası doğru qeyd olunmamışdır?",
            "answer": "Həll olunmamış elm problemlerinin həllindəki çətinliklərlə üzləşmək arzusu",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Deduksiya hansı elmi xüsusiyyətləri özündə cəmləşdirir?",
            "answer": "Ümumidən xüsusiyə aparılır",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Tədqiqat prosesi ilə bağlı qeyd olunan fikirlərdən hansı doğru deyil?",
            "answer": "Kəmiyyətin keyfiyyətə çevrilməsi prosesidir",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Subyektivizm ilə bağlı qeyd olunan fikirlərdən biri doğru deyildir?",
            "answer": "Gərçəklik obyektiv varlıqdır sosial aktyor olan insandan müstəqildir",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "İnduksiya metodunun müəllifi aşağıda adları qeyd olunanlardan kim hesab olunmaqdadır?",
            "answer": "Aristotel",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Post-Pozitivist elmi yanaşmanın xüsusiyyətlərindən hansı doğru qeyd olunmamışdır?",
            "answer": "Elmi nəzəriyyənin əsas fərziyyələri empirik şəkildə sınananmaya bilər",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Pozitivist elmin əsas fərziyyələri ilə bağlı qeyd olunan fikirlərdən hansı doğru deyildir?",
            "answer": "Təkliflərin tutarlı arqumentlərlə əsaslandırılmasına  və sınaqdan keçirilməməsi",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Karl Popper`ın Yanlışlıq prinsipinin fokuslandığı əsas fikir qeyd olunanlardan hansıdır?",
            "answer": "Elm həqiqətlər barədə məlumatların toplanması ilə deyil, yanlışların aradan qaldırılması ilə inkişaf edir",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Sosial elmər ilə bağlı qeyd olunan fikirlərdən hansı doğru deyildir?",
            "answer": "Təkliflərin tutarlı arqumentlərlə əsaslandırılmasına və sınaqdan keçirilməsinə ehtiyac duyulmaması",
            "category": "Tədqiqat Etikası"
        },
        {
            "question": "Sosial elmlərin inkişafı hansı əsrə uyğun gəlməkdədir?",
            "answer": "XVIII",
            "category": "Tədqiqat Etikası"
        },
        {
            "question": "Elm tarixinin diqqətini yönəltdiyi məqamlardan biri doğru qeyd olunmamışdır?",
            "answer": "Əldə edilmiş nəticələrin müxtəlifliyini qoruyub saxlamaq",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Elm sahələrinin cavab verməli olduğu meyarlardan hansı fikir doğru deyildir?",
            "answer": "Elm tənqidi inkar edir",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Elm tarixinin diqqət göstərdiyi məqamlar ilə bağlı qeyd olunan fikirlərdən hansı doğrudur?",
            "answer": "Hamısı",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Elmin mahiyyəti ilə bağlı qeyd olunan fikirlərdən hansı doğrudur?",
            "answer": "Elmi bilik insanlarda gerçəklik barədə etibarlı təsəvvürləri formalaşdıra bilən institutdur.",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Faktor analizindən sonra qurulmuş faktorların daha yüksək ranqlı göstərilməsinin səbəbi?",
            "answer": "Yüksək yüklərə malik olması",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Factor scores nəyə əsasən yaradılır?",
            "answer": "Faktor yükləri + dəyişən dəyərləri",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Maddələrin çox korrelyasiyalı olması hansı problemi yarada bilər?",
            "answer": "Multikollinear",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Dəyişənlərin sayının artması KMO-ya necə təsir edir?",
            "answer": "Artıra bilər",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Nümunə sayı çox olduqda KMO necə dəyişir?",
            "answer": "Arta bilər",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Faktor yükləri ilə kommunallıq arasında əlaqə?",
            "answer": "Kommunallıq yüklərin kvadratlarının cəmidir",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Kaiser normalizasiya nə üçündür?",
            "answer": "Rotasiyanın sabitliyini artırmaq",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Oblique rotasiyada faktorlar necə olur?",
            "answer": "Korrelyasiyalı ola bilər",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Ortoqonal rotasiyada faktorlar necə olur?",
            "answer": "Bir-birindən asılı deyil",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "SPSS-də faktor dəyərlərinin yaradılması üçün metodlardan biri?",
            "answer": "Barlett",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Faktor dəyərləri nəyə əsaslanır?",
            "answer": "Faktor yüklərinə",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Faktorların izah etdiyi variasiya neçə faizdən yuxarı olarsa yaxşı hesab olunur?",
            "answer": "50%",
            "category": "Təsviri Statistika"
        },
        {
            "question": "Faktor analizində çıxarılan dəyişənin səbəbi?",
            "answer": "Aşağı communality",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Eigenvalue 0.8 olduqda faktorla bağlı qərar?",
            "answer": "Silinir",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Faktor yükləri 0.70 və yuxarı olduqda necə şərh edilir?",
            "answer": "Güclü əlaqə",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Likert tipli maddələr üçün ən uyğun analiz?",
            "answer": "Faktor analizi",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Etibarlılıq analizində correlation matrix nəyi göstərir?",
            "answer": "Maddələr arası əlaqə",
            "category": "Məlumat Analizi və Ölçmə"
        },
        {
            "question": "Cronbach Alfa hansı dəyişənlər arasında hesablanır?",
            "answer": "Maddələr (items)",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Cronbach Alfa dəyərinin minimal qəbul edilən həddi?",
            "answer": "0.70",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Faktor analizində qərar vermənin ən çətin mərhələsi?",
            "answer": "Faktor adlandırılması",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "SPSS-də Anti-image matrisini necə əldə etmək olur?",
            "answer": "Descriptives--Anti-image",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Faktorlar arasında yüksək korelyasiya tələb edən çevrilmə növü?",
            "answer": "Direct Oblimin",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Faktor yükü üçün ən çox istifadə olunan minimal hədd hansı intervaldadır?",
            "answer": "0.30 – 0.40",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Communality dəyəri 0.20 olan dəyişənlə bağlı qərar?",
            "answer": "Çıxarılmalıdır",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "SPSS-də “Rotation” pəncərəsində nə edilir?",
            "answer": "Faktor çevrilməsi seçilir",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "SPSS-də faktor analizi hansı menyudadır?",
            "answer": "Analyze-Data Reduction-Factor",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Faktorların adlandırılmasında ən yüksək yüklü dəyişən necə istifadə edilir?",
            "answer": "Faktorun adı həmin dəyişənə uyğun seçilir",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Faktorların adlandırılması nə ilə çətinləşir?",
            "answer": "Yüklərin bir neçə faktora yayılması",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Varimax çevrilməsi hansı tip çevrilməyə aiddir?",
            "answer": "Ortoqonal",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Faktor çevrilməsinin əsas məqsədi nədir?",
            "answer": "Faktor yüklərinin şərhini asanlaşdırmaq",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Scree plot nə üçün istifadə olunur?",
            "answer": "Düz xəttdən əvvəlki nöqtələr faktor sayını göstərir",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "KMO < 0.5 olduqda hansı qərar doğrudur?",
            "answer": "Analiz uyğun deyil",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "KMO = 0.82 olarsa nəticə necə şərh edilir?",
            "answer": "Yüksək",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Korelyasiya matrisində əmsalların çoxunun ≥ 0.3 olması nə deməkdir?",
            "answer": "Faktor analizi üçün uyğundur",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Faktor analizi aparmaq üçün minimum neçə müşahidə tövsiyə olunur?",
            "answer": "50",
            "category": "Məlumat Toplama"
        },
        {
            "question": "Təsdiqedici faktor analizinin əsas məqsədi nədir?",
            "answer": "Təklif edilmiş faktor quruluşunu sınamaq",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Yüksək R², lakin statistik olaraq əhəmiyyətsiz β nəticəsi hansı problemi göstərə bilər?",
            "answer": "Multikollinearlıq",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "SPSS-də “Descriptives” seçimi nə üçün istifadə olunur?",
            "answer": "Təsviri statistikanı göstərmək",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Korrelyasiya və reqressiya arasındakı əsas fərq nədir?",
            "answer": "Reqressiya səbəb-nəticə əlaqəsini modelləşdirə bilər",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Xətti reqressiya modelində xəta terminlərinin orta dəyəri necə olmalıdır?",
            "answer": "0",
            "category": "Məlumat Analizi və Ölçmə"
        },
        {
            "question": "Reqressiya modelinin əsas məqsədlərindən biri hansıdır?",
            "answer": "Asılı dəyişən proqnazlaşdırmaq",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Durbin-Watson statistikası nə üçün istifadə olunur?",
            "answer": "Autokorrelyasiyanı təyin etmək",
            "category": "Təsviri Statistika"
        },
        {
            "question": "Xəta terminlərinin korrelyasiyalı olması hansı problemi yaradır?",
            "answer": "Autokorrelyasiya",
            "category": "Məlumat Analizi və Ölçmə"
        },
        {
            "question": "“Determinasiya əmsalı” hansı göstəricinin sinonimidir?",
            "answer": "R²",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Reqressiya xəttindən güclü sapmalar nəyi göstərir?",
            "answer": "Qeyri-xətti əlaqə və ya outlier",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Reqressiyada residualların normallığı necə yoxlanılır?",
            "answer": "Qrafiklərlə",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "SPSS-də “Confidence intervals 95%” nə üçün istifadə olunur?",
            "answer": "Β əmsalının etibarlılığını göstərmək",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Pearson əmsalının yaxın 1 olması nəyi göstərir?",
            "answer": "Güclü xətti əlaqə",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Scatterplot-da nöqtələr xəttdən ətraf-aralıklı yayılmışsa, bu nə deməkdir?",
            "answer": "Xətti əlaqə zəifdir",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Reqressiyada outlier-lər β əmsalına necə təsir edə bilər?",
            "answer": "Səhv təxminləri artırar",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Heteroskedastiklik daha çox hansı modellərdə rast gəlinir?",
            "answer": "Xətti modellərdə",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Adj-R² nə üçün istifadə edilir?",
            "answer": "Dəyişənlərin sayını nəzərə alır",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Müstəqil dəyişənin təsiri hansı halda “statistik əhəmiyyətli” sayılır?",
            "answer": "P <_ 0.05",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "SPSS-də çoxdəyişənli reqressiya hansı bölmədədir?",
            "answer": "Analyze-Regression-linear",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Reqressiya modelində “normality of residuals” niyə vacibdir?",
            "answer": "Təxminlərin düzgün yerinə yetirilməsi üçün",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Reqressiyada outlier ən çox hansı diaqramla aşkaredilir?",
            "answer": "Scatterplot",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "R²=0.85 nə deməkdir?",
            "answer": "Dəyişənlərin 85%-ı izah olunur",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Modelin izah gücü hansı göstərici ilə ölçülür?",
            "answer": "R²",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Reqressiya xəttinin yerdəyişməsi nəyə bağlıdır?",
            "answer": "β0",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Reqressiyada t-test hansı parametri yoxlayır?",
            "answer": "Β əmsallarının əhəmiyyətini",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "β0 ≈ 0 olması nə deməkdir?",
            "answer": "X=0 olduqda Y=0",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Reqressiya modelində F-test nəyi yoxlayır?",
            "answer": "Bütün modelin əhəmiyyətini",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Sadə xətti reqressiya modelinin qrafiki nədir?",
            "answer": "Düz xətt",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "VIF > 10 olarsa hansı nəticə verilir?",
            "answer": "Multikollinearlıq güclüdür",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Reqressiya modelinin xəttiliyi hansı vasitə ilə yoxlanır?",
            "answer": "Residual plot",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Reqressiya modelində β1 nəyin göstəricisidir?",
            "answer": "Müstəqil dəyişənin təsiri",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Korrelyasiya əmsalı mənfi olmasına baxmayaraq hansı mümkün ola bilər?",
            "answer": "Azalan xətti əlaqə",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Korrelyasiya əmsalının mütləq qiyməti artdıqca nə baş verir?",
            "answer": "Əlaqə güclənir",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Korrelyasiya cədvəlində “N” göstəricisi nədir?",
            "answer": "Müşahidələrin sayı",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Pearson korrelyasiya tətbiqi üçün əsas tələb nədir?",
            "answer": "Metrik dəyişənlər və xətti əlaqə",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "“Korrelyasiya var, amma səbəb-nəticə yoxdur” ifadəsi hansı anlayışa uyğundur?",
            "answer": "Supurius korrelyasiya",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Reqressiya tənliyində Y = 134.14 + 0.96X ifadəsində 0.96 nədir?",
            "answer": "Reqressiya əmsalı (slope)",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "r = 0.639 və p = 0.000 nəticəsi nəyi göstərir?",
            "answer": "Orta müsbət və əhəmiyyətli əlaqə",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "“Enter” metodu SPSS-də nə üçün istifadə olunur?",
            "answer": "Dəyişənləri blok şəklində modelə əlavə edir",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Reqressiya modelində R-kvadrat nəyi göstərir?",
            "answer": "Modelin izah etdiyi variasiya payını",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "VIF göstəricisinin yüksək olması nə deməkdir?",
            "answer": "Çoxsaylı əlaqə var",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Reqressiyada p-dəyəri 0.55 olan dəyişən üçün hansı nəticə doğrudur?",
            "answer": "Əhəmiyyətsizdir",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Çoxdəyişənli reqressiya neçə müstəqil dəyişənlə qurulabilər?",
            "answer": "2 və daha çox",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Reqressiya modelində sabit kəmiyyət α nəyi göstərir?",
            "answer": "X=0 olduqda Y-nin dəyərini",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "ANOVA cədvəlində p < 0.05 olarsa hansı nəticə çıxarılır?",
            "answer": "Model statistik olaraq əhəmiyyətlidir",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Reqressiya modelinin parametrlərinin tapılması üçün əsas metod hansıdır?",
            "answer": "Ən kiçik kvadratlar metodu",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Sadə xətti reqressiyada hansı dəyişənlər olmalıdır?",
            "answer": "1 asılı 1 müstəqil",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Sadə xətti reqressiya modelində xəta hansı simvollagöstərilir?",
            "answer": "E",
            "category": "Məlumat Analizi və Ölçmə"
        },
        {
            "question": "Reqressiya modelində meyli (slope) ifadə edən parametr hansıdır?",
            "answer": "β",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Reqressiya analizində “asılı dəyişən” necə adlanır?",
            "answer": "Y",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Korrelyasiya cədvəlində “Sig. (2-tailed)” nəyi göstərir?",
            "answer": "P-dəyərini",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "SPSS-də korrelyasiya analizi hansı menyu yolu ilə açılır?",
            "answer": "Analyze-Correlate-Bivariate",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Pearson korrelyasiyası hansı test növünə aiddir?",
            "answer": "Parametrik",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Spearman korrelyasiyası hansı səviyyəli dəyişənlər üçün uyğundur?",
            "answer": "Ordinal",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Korrelyasiya əmsalı hansı münasibəti göstərmir?",
            "answer": "Əlaqənin səbəb-nəticə olduğunu",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Hansı halda korrelyasiya analizi tətbiq olunmamalıdır?",
            "answer": "Dəyişənlər arasında xətti əlaqə yoxdursa",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "r = −0.85 dəyəri hansı əlaqəni göstərir?",
            "answer": "Güclü mənfi",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Korrelyasiya əmsalının r = 0 olması nə deməkdir?",
            "answer": "Heç bir xətti əlaqə yoxdur",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Pearson korrelyasiya əmsalı hansı aralıqda dəyişir?",
            "answer": "(-1:1)",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Korrelyasiya hansı növ əlaqəni qiymətləndirir?",
            "answer": "Xətti əlaqənin gücünü",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Nominal və ya ordinal səviyyəli dəyişənlərin əlaqəsini araşdırmaq üçün ən uyğun metod hansıdır?",
            "answer": "Ki-kvadrat testi",
            "category": "Məlumat Analizi və Ölçmə"
        },
        {
            "question": "Qrupların ortası deyil, dispersiya fərqləri araşdırılmalıdırsa hansı test uyğundur?",
            "answer": "Levene testi",
            "category": "Təsviri Statistika"
        },
        {
            "question": "ANOVA-da qrupların dispersiyası bərabər deyilsə, hansı variant seçilməlidir?",
            "answer": "Welch ANOVA",
            "category": "Təsviri Statistika"
        },
        {
            "question": "Qeyri-parametrik testlərdə sıralama metodu (rank) nə üçün istifadə olunur?",
            "answer": "Anormal paylanmanı neytrallaşddırmaq üçün",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Parametrik testlərdən istifadə edilməməsinin əsas səbəbi nə ola bilər?",
            "answer": "Normal paylanma pozulmuşdur",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Nominal şkalalı 2 dəyişənin əlaqəsi yoxlanılacaqsa, hansı test istifadə olunur?",
            "answer": "Chi-square",
            "category": "Məlumat Analizi və Ölçmə"
        },
        {
            "question": "İki qrup və normal paylanma yoxdur. Hansı test seçilir?",
            "answer": "Mann-Whitney",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Tədqiqatçı üç bölgədə orta gəlirin fərqli olub-olmadığını öyrənmək istəyir. Normal paylanma yoxdur. Hansı test uyğundur?",
            "answer": "Kruskal-Wallis",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Bir tədqiqatda “təhsilin səviyyəsi və siqaret istifadəsi” arasında əlaqə araşdırılır. Hansı test uyğundur?",
            "answer": "Chi-square müstəqillik testi",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Chi-square testində istifadə olunan məlumatlar necə olmalıdır?",
            "answer": "Qruplaşdırılmış və nominal",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Chi-square analizində “expected count” ədədlərinin çox kiçik olması hansı problemi yaradır?",
            "answer": "Testin etibarsızlığı",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Kruskal-Wallis testində H statistikası nəyi ölçür?",
            "answer": "Qruplararası median fərqlərini",
            "category": "Təsviri Statistika"
        },
        {
            "question": "Wilcoxon testində “pozitiv və neqativ ranklar” nəyi göstərir?",
            "answer": "Artım və azalma istiqamətindəki fərqləri",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Qeyri-parametrik testlərin hansı xüsusiyyəti onların nominal və ordinal məlumatlara uyğun edir?",
            "answer": "Rank (sıralama) istifadə etməsi",
            "category": "Məlumat Analizi və Ölçmə"
        },
        {
            "question": "Aşağıdakılardan hansı parametrik hipotez testidir?",
            "answer": "Paired t-test",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "T-testinin tətbiqində aşağıdakılardan hansının pozulması nəticələri ən çox təsirləndirir?",
            "answer": "Normal paylanma",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "ANOVA-da qrupdaxili varians nə üçün istifadə edilir?",
            "answer": "Hər qrup daxilində dəyişkənliyi ölçmək",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "ANOVA-da qruplararası varians hansı hallarda yüksək olur?",
            "answer": "Qruplar arasında fərq böyük olanda",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "t-testində sərbəstlik dərəcəsi (df) necə müəyyən edilir?",
            "answer": "n-1",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Asılı t-testində fərqlər hansı ölçü üzərində hesablanır?",
            "answer": "Hər bir fərdin əvvəl-sonra fərqi",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Parametrik testlərdən istifadə etməyin əsas səbəbi nədir?",
            "answer": "Daha yüksək statistik gücə malikdir",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Tək nümunə t-testində standart xəta (SE) necə hesablanır?",
            "answer": "SD/ kök altında n",
            "category": "Məlumat Analizi və Ölçmə"
        },
        {
            "question": "Parametrik və qeyri-parametrik testlər arasındakı ümumi fərq hansıdır?",
            "answer": "Parametrik testlər daha çox fərziyyəyə əsaslanır",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Qeyri-parametrik testlərin tətbiqi üçün əsas səbəb hansıdır?",
            "answer": "Normal paylanmanın pozulması",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Aşağıdakılardan hansı parametrik test deyil?",
            "answer": "Mann-Whitney U",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Normal paylanma yoxlanılmadan ANOVA aparmaq olarmı?",
            "answer": "Xeyr, çünki normal paylanma şərtdir",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "Eyni qrup tələbələrin “imtahandan əvvəl stress” və “imtahandan sonra stress” səviyyəsi müqayisə edilirsə:",
            "answer": "Wilcoxon",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Məlumatlar ordinaldırsa və iki müstəqil qrupun müqayisəsi lazımdırsa, hansı test seçilir?",
            "answer": "Mann-Whitney U",
            "category": "Məlumat Analizi və Ölçmə"
        },
        {
            "question": "T-testləri ilə bağlı düzgün ifadə hansıdır?",
            "answer": "Normal paylanma əsas şərtidir",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Qeyri-parametrik testlərin zəif tərəflərindən biri hansıdır?",
            "answer": "Parametrik testlərə görə daha az gücə malikdir",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Chi-square uyğunluq testində “gözlənilən tezlik” nə deməkdir?",
            "answer": "Modellə nəzərdə tutulan tezlik",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Kruskal-Wallis testi neçə qrup üçün tətbiq oluna bilər?",
            "answer": "3 və daha çox",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Mann-Whitney U testinin nəticəsində p < 0.05 olarsa:",
            "answer": "Fərq əhəmiyyətlidir",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Wilcoxon testinin t-testdən fərqli xüsusiyyəti:",
            "answer": "Rank (sıralama ) istifadə edir",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Chi-square müstəqillik testi ən çox hansı tip dəyişənlər üçün uyğundur?",
            "answer": "Nominal",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Kruskal-Wallis testində H0 nəyi bildirir?",
            "answer": "Qrupların medianları bərabərdir",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Wilcoxon testi üçün doğru olan nədir?",
            "answer": "İki asılı qrup",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Mann-Whitney U testinin əsas fərziyyəsi:",
            "answer": "Qruplar müstəqil olmalıdır",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Tukey testi hansı halda tətbiq oluna bilər?",
            "answer": "ANOVA nəticəsi əhəmiyyətli olduqda",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "SPSS-də Levene testi nəyə xidmət edir?",
            "answer": "Homogenlik (bərabər dispersiya) testidir",
            "category": "SPSS və İrəli Statistika"
        },
        {
            "question": "T-testləri əsasən nəyi müqayisə edir?",
            "answer": "Ortaları",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Müstəqil iki nümunə t-testində aşağıdakılardan hansı səhvdir?",
            "answer": "Eyni şəxslər hər iki qrupda ola bilər",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Asılı iki nümunə t-testində müşahidələr necə olmalıdır?",
            "answer": "Eyni qrupdan",
            "category": "Məlumat Toplama"
        },
        {
            "question": "Aşağıdakılardan hansı tək nümunə t-testinin tətbiq şərtlərinə daxil deyil?",
            "answer": "İki qrupun olması",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        },
        {
            "question": "Aşağıdakılardan hansı qeyri-parametrik test tələb edir?",
            "answer": "Normal paylanmış məlumat",
            "category": "Tədqiqat Dizaynı və Metodologiya"
        }
    ];

    let selectedCategory = null;
    let currentQuestionIndex = 0;
    let score = 0;
    let shuffledQuestions = [];

    // DOM Elements
    const categoryScreen = document.getElementById('category-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const categoryGrid = document.getElementById('category-grid');
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const nextBtn = document.getElementById('next-btn');
    const backBtn = document.getElementById('back-btn');
    const questionCountSpan = document.getElementById('question-count');
    const scoreSpan = document.getElementById('score');
    const notebookArea = document.getElementById('notebook-area');
    const notesList = document.getElementById('notes-list');

    // Initialize app
    showCategorySelection();

    function showCategorySelection() {
        categoryScreen.classList.remove('hidden');
        quizScreen.classList.add('hidden');
        categoryGrid.innerHTML = '';

        // Count questions per category
        const categoryCounts = {};
        questionsData.forEach(q => {
            categoryCounts[q.category] = (categoryCounts[q.category] || 0) + 1;
        });

        categories.forEach(cat => {
            let count;
            if (cat.name === "Hamısı") {
                count = questionsData.length;
            } else if (cat.name === "Random 25 Sual") {
                count = 25;
            } else {
                count = categoryCounts[cat.name] || 0;
            }

            const card = document.createElement('div');
            card.className = 'category-card';
            card.style.background = cat.gradient;
            card.innerHTML = `
                <div class="category-icon">${cat.icon}</div>
                <div class="category-name">${cat.name}</div>
                <div class="category-count">${count} sual</div>
            `;
            card.addEventListener('click', () => selectCategory(cat.name));
            categoryGrid.appendChild(card);
        });
    }

    function selectCategory(catName) {
        selectedCategory = catName;
        startQuiz();
    }

    function startQuiz() {
        // Filter questions by category
        let filteredQuestions;
        if (selectedCategory === "Hamısı") {
            filteredQuestions = questionsData;
        } else if (selectedCategory === "Random 25 Sual") {
            // Get completely random 25 questions from entire database
            const shuffled = [...questionsData].sort(() => Math.random() - 0.5);
            filteredQuestions = shuffled.slice(0, 25);
        } else {
            filteredQuestions = questionsData.filter(q => q.category === selectedCategory);
        }

        // Shuffle questions
        shuffledQuestions = filteredQuestions.sort(() => Math.random() - 0.5);
        currentQuestionIndex = 0;
        score = 0;

        // Reset notebook
        notesList.innerHTML = '';
        notebookArea.classList.add('hidden');

        // Show quiz screen
        categoryScreen.classList.add('hidden');
        quizScreen.classList.remove('hidden');

        updateStats();
        showQuestion();
    }

    function showQuestion() {
        resetState();
        const currentQuestion = shuffledQuestions[currentQuestionIndex];

        questionText.textContent = currentQuestion.question;

        // Create options array: Correct answer + 3 Distractors
        let options = [currentQuestion.answer];

        // Get 3 random distractors from questions in same or related categories
        const distractors = new Set();
        const potentialDistractors = questionsData.filter(q => q.answer !== currentQuestion.answer);

        while (distractors.size < 3 && potentialDistractors.length > 0) {
            const randomQ = potentialDistractors[Math.floor(Math.random() * potentialDistractors.length)];
            if (!distractors.has(randomQ.answer)) {
                distractors.add(randomQ.answer);
            }
        }
        options = options.concat(Array.from(distractors));

        // Shuffle options
        options.sort(() => Math.random() - 0.5);

        options.forEach(option => {
            const button = document.createElement('button');
            button.innerText = option;
            button.classList.add('option-btn');
            button.addEventListener('click', () => selectAnswer(button, currentQuestion));
            optionsContainer.appendChild(button);
        });

        updateStats();
    }

    function resetState() {
        nextBtn.classList.add('hidden');
        while (optionsContainer.firstChild) {
            optionsContainer.removeChild(optionsContainer.firstChild);
        }
    }

    function selectAnswer(selectedButton, questionObj) {
        const buttons = document.querySelectorAll('.option-btn');
        const correctAnswer = questionObj.answer;

        // Disable all buttons to prevent multiple clicks
        buttons.forEach(btn => btn.disabled = true);

        if (selectedButton.innerText === correctAnswer) {
            selectedButton.classList.add('correct');
            score++;
        } else {
            selectedButton.classList.add('incorrect');
            // Find and highlight the correct answer
            buttons.forEach(btn => {
                if (btn.innerText === correctAnswer) {
                    btn.classList.add('correct');
                }
            });

            // Add to notebook
            addNote(questionObj);
        }

        updateStats();
        nextBtn.classList.remove('hidden');
    }

    function addNote(questionObj) {
        notebookArea.classList.remove('hidden');

        const noteItem = document.createElement('div');
        noteItem.classList.add('note-item');

        noteItem.innerHTML = `
            <div class="note-question">${questionObj.question}</div>
            <div class="note-answer">Doğru cavab: ${questionObj.answer}</div>
        `;

        // Add to top of list
        notesList.insertBefore(noteItem, notesList.firstChild);
    }

    function updateStats() {
        questionCountSpan.textContent = `Sual: ${currentQuestionIndex + 1}/${shuffledQuestions.length}`;
        scoreSpan.textContent = `Düzgün: ${score}`;
    }

    // Event Listeners
    backBtn.addEventListener('click', () => {
        showCategorySelection();
    });

    nextBtn.addEventListener('click', () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < shuffledQuestions.length) {
            showQuestion();
        } else {
            // Quiz finished
            questionText.textContent = `Test bitdi! Nəticəniz: ${score} / ${shuffledQuestions.length}`;
            optionsContainer.innerHTML = '<button class="option-btn" style="background: var(--success-color);" onclick="location.reload()">Yenidən Başla</button>';
            nextBtn.classList.add('hidden');
        }
    });
});
