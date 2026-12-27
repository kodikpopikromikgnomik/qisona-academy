const practice12={
ru:`Опиши пользователя и одно главное действие|Собери первый экран по своему заданию|Исправь кнопку и объясни изменение кода|Сравни экран на двух ширинах
Вычисли стоимость для двух разных ставок|Вынеси расчёт в функцию и отклони отрицательное время|Прочитай таблицу и выдели пустые строки|Сверь итог отчёта с ручным подсчётом
Сверстай карточку без горизонтальной прокрутки|Добавь обработчик кнопки и проверь повторное нажатие|Покажи ошибку рядом с пустым полем|Выведи тестовый ответ и состояние ожидания|Проверь форму с клавиатуры и на телефоне
Нарисуй путь заявки и развилку|Передай учебный объект между узлами|Добавь шаг одобрения перед действием|Направь пустой запрос на повторную проверку
Покажи переход от запуска к услугам|Собери выбор слота касанием|Сохрани выбор при возврате на экран|Исключи повторное подтверждение
Опиши путь покупателя до корзины|Выровняй карточки и задай иерархию текста|Создай две версии состояния кнопки|Свяжи два экрана и добавь путь назад
Нормализуй даты и найди дубли|Сопоставь итог формулы и сводной|Сгруппируй заказы по товару|Сравни вывод скрипта и таблицы
Запиши условия и ожидаемый итог|Добавь обычный, нулевой и граничный примеры|Найди неверный оператор и объясни причину|Повтори тесты и сравни результаты`,
en:`Define a user and one key action|Build the first screen from the brief|Fix a button and explain the code change|Compare two viewport widths
Calculate two hourly rates|Write a function rejecting negative time|Flag blank rows in a table|Check the report against a manual sum
Build a card without horizontal scroll|Handle a button twice|Show an inline empty field error|Render a mock response and loading state|Test by keyboard and on mobile
Map a request and branch|Pass sample data between nodes|Add human approval before action|Route empty requests for review
Map launch to service selection|Build a touch slot picker|Keep the selection on back|Prevent duplicate confirmation
Map the route to cart|Align cards and text hierarchy|Create two button states|Connect screens and a back action
Normalize dates and find duplicates|Compare formula and pivot totals|Group orders by item|Compare script and spreadsheet output
Define expected results|Add normal, zero and boundary cases|Explain the faulty operator|Repeat tests and compare`,
ka:`აღწერე მომხმარებელი და მთავარი მოქმედება|შექმენი პირველი ეკრანი დავალების მიხედვით|შეასწორე ღილაკი და ახსენი ცვლილება|შეადარე ორი ზომის ეკრანი
გამოთვალე ორი ტარიფით|ფუნქციით გამორიცხე უარყოფითი დრო|იპოვე ცარიელი სტრიქონები|შეადარე ჯამი ხელით დათვლილს
შექმენი ადაპტური ბარათი|ორჯერ შეამოწმე ღილაკი|აჩვენე შეცდომა ცარიელ ველთან|აჩვენე პასუხი და ლოდინი|შეამოწმე კლავიატურით და ტელეფონით
დახატე განაცხადის ორი გზა|გადაეცი მონაცემი კვანძებს|დაამატე ადამიანის თანხმობა|ცარიელი მოთხოვნა გადაამოწმე
აღწერე სერვისის არჩევა|შექმენი დროის არჩევანი|შეინარჩუნე არჩევანი დაბრუნებისას|გამორიცხე ორმაგი დადასტურება
დახატე გზა კალათამდე|გაასწორე ბარათები და ტექსტი|შექმენი ღილაკის ორი მდგომარეობა|დააკავშირე ეკრანები და დაამატე დაბრუნება
გაასწორე თარიღები და იპოვე დუბლიკატები|შეადარე ფორმულა და შეჯამება|დააჯგუფე შეკვეთები პროდუქტით|შეადარე სკრიპტი და ცხრილი
აღწერე მოსალოდნელი შედეგი|შეამოწმე ჩვეულებრივი, ნულოვანი და ზღვრული შემთხვევა|ახსენი მცდარი ოპერატორი|გაიმეორე ტესტები და შეადარე`,
tr:`Kullanıcıyı ve ana eylemi tanımla|İlk ekranı tasarla|Düğmeyi düzelt ve kodu açıkla|İki ekran genişliğini karşılaştır
İki ücret hesapla|Negatif süreyi reddeden işlev yaz|Boş satırları bul|Raporu elle doğrula
Yatay kaymayan kart oluştur|Düğmeye iki kez basmayı dene|Boş alanda hata göster|Örnek yanıt ve yüklenme durumu ekle|Klavye ve telefonda dene
Talep akışını ve ayrımı çiz|Düğümler arasında veri aktar|İnsan onayı ekle|Boş talepleri incelemeye yönlendir
Hizmet seçimini göster|Dokunarak saat seç|Geri dönünce seçimi koru|Çift onayı önle
Sepete giden yolu çiz|Kartları ve metni hizala|İki düğme durumu tasarla|Ekranları bağla ve geri dönüş ekle
Tarihleri düzenle ve tekrarları bul|Formülü özetle karşılaştır|Siparişleri ürüne göre grupla|Betiği tabloyla karşılaştır
Beklenen sonucu yaz|Normal, sıfır ve sınır durumlarını dene|Hatalı işlemi açıkla|Testleri tekrarla ve karşılaştır`
}[document.documentElement.lang].split('\n').map(l=>l.split('|'))
