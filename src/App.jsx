import React, { useEffect, useState } from 'react';
import './style.css';

import freshGreenImage from './fresh-green.jpg';
import blueRedImage from './blue-red.jpg';
import sunnyBerryImage from './ruby.jpg';
import redFizzImage from './red-fizz.jpg';

const drinks = [
  {
    id: 'fresh-green', number: '01', accent: '84, 140, 62', name: 'Fresh Green',
    category: 'FRESH · HERBAL · FRUIT-FORWARD',
    image: freshGreenImage,
    description: {
      en: 'Green apple, hidden spinach and ginger warmth in a naturally textured smoothie.',
      fa: 'سیب سبز، اسفناج پنهان و گرمای زنجبیل در اسموتی‌ای با بافت طبیعی.'
    },
    story: {
      en: 'Fresh Green began with a simple idea: to bring spinach into a drink without making it taste like vegetables. Rather than dominating the flavor, spinach quietly contributes its vibrant green color and rich texture. The result is a fresh, fruit-forward drink that feels lively, refreshing and full of life.',
      fa: 'ایده‌ی Fresh Green از یک چالش ساده شکل گرفت: چطور می‌توان اسفناج را وارد یک نوشیدنی کرد، بدون اینکه طعم سبزیجات بر تجربه‌ی نوشیدن غلبه کند؟ هدف، ساخت ترکیبی تازه، میوه‌ای و خوش‌نوش بود که اسفناج در آن حضوری پنهان داشته باشد؛ نوشیدنی‌ای با حس زندگی و تازگی، بدون اینکه مصرف‌کننده احساس کند در حال نوشیدن سبزیجات است.'
    },
    profile: {
      acidity: 2, sweetness: 3, bitterness: 0, body: 5, astringency: 0, carbonation: 0,
      aroma: { en: 'Fresh lemon aroma.', fa: 'عطر لیموی تازه.' },
      texture: { en: 'Full-bodied with a rich, naturally textured feel.', fa: 'بافتی غنی و طبیعی با بادی بالا.' },
      finish: { en: 'A lingering ginger warmth that emerges as you swallow and stays briefly on the palate.', fa: 'گرمای زنجبیل هنگام بلع ظاهر می‌شود و برای مدتی کوتاه در پایان نوشیدن باقی می‌ماند.' }
    },
    architecture: {
      en: 'Spinach serves as an experiential element, adding vibrant color, texture and a sense of well-being without introducing a noticeable vegetal flavor. Green apple brings its own aroma, texture and acidity. Lime complements the green apple aromatically and balances sweetness. Ginger adds depth, bridges the components and leaves a warming finish. Apple juice acts as the liquid base, binding the solid ingredients into a cohesive smoothie texture while enhancing the green apple’s aroma and flavor.',
      fa: 'اسفناج با ایجاد رنگ سبز زنده، غنی‌تر کردن بافت و تداعی حس سلامت، بدون ایجاد طعم محسوس سبزیجات، در ترکیب حضور دارد. سیب سبز عطر، بافت و اسیدیته‌ی میوه‌ای خود را وارد نوشیدنی می‌کند. لایم عطر سیب سبز را تکمیل کرده و به تعادل شیرینی کمک می‌کند. زنجبیل به ترکیب عمق می‌دهد، میان اجزا پیوند ایجاد می‌کند و گرمای انتهایی نوشیدنی را شکل می‌دهد. آب سیب نیز با تأمین پایه‌ی مایع، مواد جامد را به هم پیوند می‌دهد و ضمن ایجاد بافت یکپارچه‌ی اسموتی، عطر و طعم سیب سبز را تقویت می‌کند.'
    },
    ingredients: [
      { name: { en: 'Fresh spinach leaves', fa: 'برگ اسفناج تازه' }, amount: { en: '20–25 g', fa: '۲۰ تا ۲۵ گرم' } },
      { name: { en: 'Fresh ginger, peeled (never more than this)', fa: 'زنجبیل تازه بدون پوست (به هیچ‌وجه بیشتر نشود)' }, amount: { en: '4–5 g', fa: '۴ تا ۵ گرم' } },
      { name: { en: 'Green apple juice', fa: 'آب سیب سبز' }, amount: { en: '90–100 ml', fa: '۹۰ تا ۱۰۰ میلی‌لیتر' } },
      { name: { en: 'Green apple, peeled', fa: 'سیب سبز بدون پوست' }, amount: { en: '80–85 g', fa: '۸۰ تا ۸۵ گرم' } },
      { name: { en: 'Fresh lime juice', fa: 'آب لایم تازه' }, amount: { en: '5–10 ml', fa: '۵ تا ۱۰ میلی‌لیتر' } },
      { name: { en: 'Crushed ice', fa: 'یخ خردشده' }, amount: { en: '70–80 g', fa: '۷۰ تا ۸۰ گرم' } }
    ],
    preparation: {
      en: 'Crush the ice first, as it is large and hard. Blend everything well together.\nTaste before serving. This drink should not be sweet like the others; the natural sweetness should be light, with freshness leading.\nIf it is too low in sweetness, add 5 to 10 ml of simple syrup.',
      fa: 'ابتدا یخ‌ها را خرد کنید، چون درشت و سفت هستند. همه‌ی مواد را در بلندر خوب میکس کنید.\nقبل از سرو حتماً طعم را تست کنید. این نوشیدنی نباید مثل بقیه شیرین باشد؛ شیرینی طبیعی کم حس شود و بیشتر حس تازگی و فرش بودن بدهد.\nاگر خیلی کم‌شیرین بود، می‌توانید ۵ تا ۱۰ میلی‌لیتر سیمپل سیروپ اضافه کنید.'
    },
    presentation: {
      en: 'Garnish with a thin slice of green apple and a small spinach leaf.',
      fa: 'گارنیش: یک برش نازک سیب سبز و یک برگ کوچک اسفناج.'
    },
    gallery: []
  },
  {
    id: 'blue-red', number: '02', accent: '38, 120, 140', name: 'Blue Red',
    category: 'FRUITY · LAYERED · CREAMY', image: blueRedImage,
    description: { en: 'A layered composition of red-fruit notes and coconut.', fa: 'ترکیبی لایه‌ای با طعم میوه‌های قرمز و نارگیل.' },
    story: {
      en: 'Blue Red began with a client request. Our Blue Coconut was only blue, and the brief was to make it red and blue. Testing showed that strawberry and cranberry syrup could do both jobs: bring red into the glass and improve the flavor. The original was thick and built for a rocks glass, so coconut milk and orange juice were used to lighten it for the standard glass, while keeping coconut as the identity of the drink.',
      fa: 'Blue Red از یک درخواست شکل گرفت. نوشیدنی Blue Coconut فقط آبی بود و کارفرما می‌خواست رنگ قرمز هم در آن دیده شود. در آزمون‌ها مشخص شد توت‌فرنگی و سیروپ کرن‌بری هم می‌توانند طعم را بهتر کنند و هم ظاهر را به چیزی که خواسته شده نزدیک‌تر. نسخه‌ی اول غلیظ‌تر بود و برای لیوان راک ساخته شده بود؛ با شیر نارگیل و آب پرتقال آن را رقیق‌تر کردیم تا با لیوان استاندارد هماهنگ شود، بدون اینکه هویت نارگیل در آن گم شود.'
    },
    profile: {
      acidity: 3, sweetness: 3, bitterness: 0, body: 3, astringency: 0, carbonation: 0,
      aroma: { en: 'Soft coconut with a bright orange lift.', fa: 'نارگیل ملایم با طراوت پرتقال.' },
      texture: { en: 'Smooth and creamy, with muddled strawberry pieces at the base.', fa: 'نرم و کرمی، با تکه‌های له‌شده‌ی توت‌فرنگی ته لیوان.' },
      finish: { en: 'A gentle coconut finish with light berry sweetness.', fa: 'پایان ملایم نارگیلی با شیرینی میوه‌ای توت‌فرنگی.' }
    },
    architecture: {
      en: 'Coconut milk is the hero and the identity of the drink; it brings creaminess without dominating. Orange juice lightens the body and keeps the coconut from taking over, so orange and strawberry stay noticeable. Blue curaçao syrup gives the blue color and a light citrus note. Strawberry and cranberry syrup, muddled at the base, create the red layer and the berry flavor, with soft strawberry pieces you can taste. Lime juice balances the sweetness.',
      fa: 'شیر نارگیل قهرمان و هویت نوشیدنی است؛ کرمی بودن را می‌آورد، بدون اینکه غالب شود. آب پرتقال بادی را سبک‌تر می‌کند و نمی‌گذارد نارگیل همه‌چیز را بپوشاند، تا پرتقال و توت‌فرنگی هم حس شوند. سیروپ بلوکاراسائو رنگ آبی و نت ملایم مرکباتی را می‌دهد. توت‌فرنگی و سیروپ کرن‌بری که ته لیوان له می‌شوند، لایه‌ی قرمز و طعم میوه‌ای را می‌سازند و تکه‌های نرم توت‌فرنگی هم قابل چشیدن‌اند. آب لایم شیرینی را متعادل می‌کند.'
    },
    ingredients: [
      { name: { en: 'Coconut milk', fa: 'شیر نارگیل' }, amount: { en: '60 ml', fa: '۶۰ میلی‌لیتر' } },
      { name: { en: 'Orange juice', fa: 'آب پرتقال' }, amount: { en: '100–110 ml', fa: '۱۰۰ تا ۱۱۰ میلی‌لیتر' } },
      { name: { en: 'Strawberry', fa: 'توت‌فرنگی' }, amount: { en: '30–35 g', fa: '۳۰ تا ۳۵ گرم' } },
      { name: { en: 'Cranberry syrup', fa: 'سیروپ کرن‌بری' }, amount: { en: '10 ml', fa: '۱۰ میلی‌لیتر' } },
      { name: { en: 'Blue curaçao syrup', fa: 'سیروپ بلوکاراسائو' }, amount: { en: '15–20 ml', fa: '۱۵ تا ۲۰ میلی‌لیتر' } },
      { name: { en: 'Fresh lime juice', fa: 'آب لایم تازه' }, amount: { en: '10 ml', fa: '۱۰ میلی‌لیتر' } },
      { name: { en: 'Ice', fa: 'یخ' }, amount: null }
    ],
    preparation: {
      en: 'Muddle the strawberries with the cranberry syrup well at the bottom of the glass, then add ice.\nShake the coconut milk, orange juice, blue curaçao syrup and lime juice hard with ice for 10 seconds.\nTaste before pouring. If it is too sweet, add more lime juice and shake again for 2 to 3 seconds.\nStrain through the shaker strainer into the glass, pouring slowly over the back of a spoon.\nCoconut is the hero but should not dominate; balance it by adjusting its ratio to the orange juice.',
      fa: 'توت‌فرنگی و سیروپ کرن‌بری را ته لیوان خوب له کنید و بعد یخ اضافه کنید.\nشیر نارگیل، آب پرتقال، سیروپ بلوکاراسائو و آب لایم را با یخ ۱۰ ثانیه محکم شیک کنید.\nقبل از ریختن، طعم را تست کنید. اگر شیرینی زیاد بود، آب لایم را بیشتر کنید و ۲ تا ۳ ثانیه دوباره شیک کنید.\nبا صافی شیکر، آهسته و با پشت قاشق داخل لیوان بریزید.\nقهرمان طعم نارگیل است اما نباید غالب شود؛ با تغییر نسبت آن به آب پرتقال می‌توانید تعادل را تنظیم کنید.'
    },
    presentation: {
      en: 'Garnish with a thin slice of orange or a dried orange.',
      fa: 'گارنیش: یک برش نازک پرتقال یا پرتقال خشک.'
    },
    gallery: []
  },
  {
    id: 'sunny-berry', number: '03', accent: '226, 84, 66', name: 'Sunny Berry',
    category: 'FRUITY · SLUSHY · TART', image: sunnyBerryImage,
    description: {
      en: 'A bright, tart summer slush where barberry adds depth to strawberry and orange.',
      fa: 'اسلاشی تابستانی، روشن و ترش که زرشک به توت‌فرنگی و پرتقال عمق می‌دهد.'
    },
    story: {
      en: 'Sunny Berry is named for its color and its summer taste. Its look comes from the red streak of premix running down the glass as a garnish. Barberry is the idea behind it: a fruit that adds depth and a different kind of acidity. In this drink it works alongside strawberry, orange and cranberry, so the result is bright, tart and refreshing.',
      fa: 'نام Sunny Berry از رنگ و حس و طعم تابستانی‌اش می‌آید. ظاهرش را رگه‌ی قرمز پریمیکس روی دیواره‌ی لیوان می‌سازد که هم گارنیش است و هم نشانه‌ی هویتی نوشیدنی. ایده‌ی اصلی زرشک است؛ میوه‌ای که عمق و اسیدیته‌ی متفاوتی به ترکیب می‌دهد. در این نوشیدنی کنار توت‌فرنگی، پرتقال و کرن‌بری قرار گرفته و نتیجه ترکیبی روشن، ترش و خنک است.'
    },
    profile: {
      acidity: 3, sweetness: 3, bitterness: 0, body: 4, astringency: 0, carbonation: 0,
      aroma: { en: 'Fresh strawberry and orange.', fa: 'توت‌فرنگی تازه و پرتقال.' },
      texture: { en: 'Icy and slushy, thick yet light.', fa: 'اسلاشی و یخی، غلیظ اما سبک.' },
      finish: { en: 'A deep, clean barberry tartness.', fa: 'ترشی عمیق و تمیز زرشک.' }
    },
    architecture: {
      en: 'Barberry premix gives the drink its depth and distinctive acidity; the astringency of barberry is controlled by blending it with strawberry and honey. Strawberry brings fresh fruit sweetness and color. Orange juice is the liquid base and softens the acidity. Cranberry syrup adds sweetness, red color and a berry note. Lime juice balances the sweetness, and ice blended in gives the slush texture.',
      fa: 'پریمیکس زرشک عمق و اسیدیته‌ی خاص نوشیدنی را می‌سازد و گسی زرشک با توت‌فرنگی و عسل کنترل شده است. توت‌فرنگی شیرینی میوه‌ای تازه و رنگ می‌دهد. آب پرتقال پایه‌ی مایع است و اسیدیته را نرم می‌کند. سیروپ کرن‌بری شیرینی، رنگ قرمز و نت میوه‌ای اضافه می‌کند. آب لایم شیرینی را متعادل می‌کند و یخِ میکس‌شده بافت اسلاش را می‌سازد.'
    },
    ingredients: [
      { name: { en: 'Strawberry', fa: 'توت‌فرنگی' }, amount: { en: '25–30 g', fa: '۲۵ تا ۳۰ گرم' } },
      { name: { en: 'Cranberry syrup', fa: 'سیروپ کرن‌بری' }, amount: { en: '20 ml', fa: '۲۰ میلی‌لیتر' } },
      { name: { en: 'Orange juice', fa: 'آب پرتقال' }, amount: { en: '80 ml', fa: '۸۰ میلی‌لیتر' } },
      { name: { en: 'Fresh lime juice', fa: 'آب لایم تازه' }, amount: { en: '10–15 ml', fa: '۱۰ تا ۱۵ میلی‌لیتر' } },
      { name: { en: 'Barberry premix', fa: 'پریمیکس زرشک' }, amount: { en: '15 ml', fa: '۱۵ میلی‌لیتر' } },
      { name: { en: 'Crushed ice', fa: 'یخ خردشده' }, amount: { en: '80–100 g', fa: '۸۰ تا ۱۰۰ گرم' } }
    ],
    preparation: {
      en: 'Crush the ice first, as it is large and hard. Blend everything well with the ice.\nTaste before serving. If it is too sweet, add more lime juice; if it is not sweet enough, add about 10 ml of simple syrup.\n\nBarberry and strawberry premix (make ahead): soak 120 g barberries in 360 g water at 60 to 70 °C for 30 minutes. The water should not be boiling; if it does not burn your finger, the temperature is right. Discard about half of the barberry water, then blend the barberries with the remaining water very well. Add 180 g strawberries and blend again; they do not need to be as smooth as the barberries. Fine-strain into a container or pitcher, add 15 g honey and stir well with a spoon. Store in a bottle in the refrigerator and check it every day.\n\nSimple syrup (1:1): dissolve 300 g sugar in 300 g hot water. Once cool, bottle it and keep it at room temperature.',
      fa: 'ابتدا یخ‌ها را خرد کنید، چون درشت و سفت هستند. همه‌ی مواد را با یخ در بلندر خوب میکس کنید.\nقبل از سرو حتماً طعم را تست کنید. اگر شیرینی زیاد بود، آب لایم را بیشتر کنید؛ اگر کم بود، حدود ۱۰ میلی‌لیتر سیمپل سیروپ اضافه کنید.\n\nپریمیکس زرشک و توت‌فرنگی (از قبل آماده شود): ۱۲۰ گرم زرشک را ۳۰ دقیقه در ۳۶۰ گرم آب ۶۰ تا ۷۰ درجه خیس کنید. آب نباید جوش باشد؛ اگر انگشتتان نسوخت، دما مناسب است. حدود نصف آب زرشک را دور بریزید و زرشک را با باقی آب خوب بلندر کنید. ۱۸۰ گرم توت‌فرنگی اضافه کنید و دوباره میکس کنید؛ لازم نیست مثل زرشک له شود. مایع نهایی را فاین استرین کنید داخل یک ظرف یا پیچر، ۱۵ گرم عسل اضافه کنید و با قاشق خوب هم بزنید. داخل بطری و حتماً در یخچال نگهداری شود و هر روز چک شود.\n\nسیمپل سیروپ (نسبت ۱ به ۱): ۳۰۰ گرم شکر را در ۳۰۰ گرم آب جوش کاملاً حل کنید. بعد از خنک شدن داخل بطری و در دمای محیط نگهداری کنید.'
    },
    presentation: {
      en: 'Garnish with a slice of strawberry with its green leaf. Pour about 15 ml of barberry premix at the edge of the glass and open its path down the glass wall with the back of a spoon or any thin tool, so a red streak runs down the glass.',
      fa: 'گارنیش: یک برش توت‌فرنگی همراه برگ سبزش. حدود ۱۵ میلی‌لیتر پریمیکس را گوشه‌ی لیوان بریزید و با ته قاشق یا هر چیز نازک مسیرش را از دیواره‌ی لیوان باز کنید تا یک رگه‌ی قرمز به پایین برود.'
    },
    gallery: []
  },
  {
    id: 'red-fizz', number: '04', accent: '196, 36, 54', name: 'Red Fizz',
    category: 'TART · SPARKLING · FOOD-FRIENDLY', image: redFizzImage,
    description: {
      en: 'Barberry takes the lead: a light, sparkling, food-friendly drink in the spirit of a lemonade.',
      fa: 'زرشک در مرکز؛ نوشیدنی‌ای سبک و گازدار و مناسب همراهی غذا، در حال‌وهوای لیموناد.'
    },
    story: {
      en: 'Red Fizz was made to put barberry first. In our other drinks barberry adds depth in a supporting role, but here it is the hero. Sparkling water lets its character come through, and strawberry rounds it out with fruity softness. The result is a light, refreshing drink that works well with food, in the spirit of a lemonade.',
      fa: 'Red Fizz برای این ساخته شد که زرشک قهرمان اول باشد. در نوشیدنی‌های دیگر، زرشک نقش مکمل و عمق‌دهنده دارد؛ اینجا خودش در مرکز قرار گرفته. آب گازدار شخصیت زرشک را بیشتر آشکار می‌کند و طعم میوه‌ای و گرد توت‌فرنگی ترکیب را کامل می‌کند. نتیجه نوشیدنی سبک و خنکی است که مثل لیموناد، همراه غذا هم خوب می‌نشیند.'
    },
    profile: {
      acidity: 3, sweetness: 2, bitterness: 0, body: 1, astringency: 0, carbonation: 4,
      aroma: { en: 'Orange zest and red fruit.', fa: 'پوست پرتقال و میوه‌ی قرمز.' },
      texture: { en: 'Light and sparkling, with fine bubbles.', fa: 'سبک و گازدار، با حباب‌های ریز.' },
      finish: { en: 'A clean barberry tartness that stays crisp and bright.', fa: 'ترشی تمیز زرشک که تا آخر خنک و روشن می‌ماند.' }
    },
    architecture: {
      en: 'The barberry and strawberry premix is the heart of the drink: barberry brings its signature tartness and depth, while strawberry and honey soften and round it. Cranberry syrup adds red color and a berry note. Orange zest contributes aroma only, without adding juice or sweetness. Soda lengthens the drink, lifts the barberry character and gives it a light, fizzy body.',
      fa: 'پریمیکس زرشک و توت‌فرنگی قلب نوشیدنی است: زرشک ترشی شاخص و عمق را می‌آورد و توت‌فرنگی و عسل آن را نرم و گرد می‌کنند. سیروپ کرن‌بری رنگ قرمز و نت میوه‌ای اضافه می‌کند. زست پرتقال فقط عطر می‌دهد، بدون آب یا شیرینی اضافه. سودا نوشیدنی را بلندتر می‌کند، شخصیت زرشک را بیشتر نشان می‌دهد و بدنه‌ی سبک و گازدار می‌سازد.'
    },
    ingredients: [
      { name: { en: 'Barberry and strawberry premix', fa: 'پریمیکس زرشک و توت‌فرنگی' }, amount: { en: '110–120 ml', fa: '۱۱۰ تا ۱۲۰ میلی‌لیتر' } },
      { name: { en: 'Cranberry syrup', fa: 'سیروپ کرن‌بری' }, amount: { en: '10 ml', fa: '۱۰ میلی‌لیتر' } },
      { name: { en: 'Orange zest (a strip, as little white pith as possible)', fa: 'زست پرتقال (یک برش، با کمترین پوست سفید)' }, amount: null },
      { name: { en: 'Ice', fa: 'یخ' }, amount: null },
      { name: { en: 'Soda', fa: 'سودا' }, amount: { en: 'To fill the glass', fa: 'تا پر شدن لیوان' } }
    ],
    preparation: {
      en: 'Shake the premix, cranberry syrup and orange zest well with ice, then strain through the shaker strainer into the glass.\nAdd more ice and top with soda until the glass is full.\n\nBarberry and strawberry premix (make ahead): soak 120 g barberries in 360 g water at 60 to 70 °C for 30 minutes. The water should not be boiling; if it does not burn your finger, the temperature is right. Discard about half of the barberry water, then blend the barberries with the remaining water very well. Add 180 g strawberries and blend again; they do not need to be as smooth as the barberries. Fine-strain into a container or pitcher, add 15 g honey and stir well with a spoon. Store in a bottle in the refrigerator and check it every day.',
      fa: 'پریمیکس، سیروپ کرن‌بری و زست پرتقال را با یخ خوب شیک کنید و با صافی شیکر داخل لیوان استرین کنید.\nیخ اضافه کنید و با سودا لیوان را پر کنید.\n\nپریمیکس زرشک و توت‌فرنگی (از قبل آماده شود): ۱۲۰ گرم زرشک را ۳۰ دقیقه در ۳۶۰ گرم آب ۶۰ تا ۷۰ درجه خیس کنید. آب نباید جوش باشد؛ اگر انگشتتان نسوخت، دما مناسب است. حدود نصف آب زرشک را دور بریزید و زرشک را با باقی آب خوب بلندر کنید. ۱۸۰ گرم توت‌فرنگی اضافه کنید و دوباره میکس کنید؛ لازم نیست مثل زرشک له شود. مایع نهایی را فاین استرین کنید داخل یک ظرف یا پیچر، ۱۵ گرم عسل اضافه کنید و با قاشق خوب هم بزنید. داخل بطری و حتماً در یخچال نگهداری شود و هر روز چک شود.'
    },
    presentation: {
      en: 'Garnish with orange zest and 2 to 3 dried barberries.',
      fa: 'گارنیش: زست پرتقال و ۲ تا ۳ دانه زرشک خشک.'
    },
    gallery: []
  }
];

const content = {
  en: {
    collection: 'The Collection', coldBar: 'The World', about: 'About',
    heroKicker: 'AN INDEPENDENT DRINK JOURNAL',
    heroTitle: 'The World of Cold Bar',
    heroSubtitle: 'A personal archive of liquid experiments, thoughtful combinations and the art of cold drinks.',
    heroButton: 'Explore the collection',
    aboutTitle: 'Beyond the Glass',
    aboutText: 'Cold Bar Lab is a personal space for exploring flavor, texture, ingredients and the ideas behind cold drinks. Each creation is an opportunity to experiment, observe and discover.',
    archiveTitle: 'The Collection', archiveSubtitle: 'A growing archive of ideas, experiments and flavors.',
    explore: 'Explore drink', back: 'Back to collection',
    story: 'The Story', profile: 'Flavor Profile', architecture: 'Drink Architecture', recipe: 'Recipe & Serve',
    acidity: 'Acidity', sweetness: 'Sweetness', bitterness: 'Bitterness', body: 'Body', astringency: 'Astringency', carbonation: 'Carbonation',
    aroma: 'Aroma', texture: 'Texture', finish: 'Finish', ingredients: 'Ingredients', preparation: 'Preparation', presentation: 'Serving & Presentation',
    notesTitle: 'The World of Cold Bar', notesIntro: 'Thoughts, observations and explorations from the world of cold drinks.',
    readMore: 'Read more', close: 'Close', footerText: 'A personal archive of liquid experiments.',
    instagram: 'Instagram', telegram: 'Telegram', email: 'Email', home: 'Home',
    noNotes: 'New notes will be added here.', emptySection: 'This section will be completed later.',
    emptyDescription: 'Description will be added later.',
    eyebrowLab: '01 / THE LAB', eyebrowArchive: '02 / THE ARCHIVE', eyebrowNotes: '03 / NOTES & DISCOVERIES',
    curated: 'A CURATED SELECTION FROM THE LAB', chooseLanguage: 'Choose your language'
  },
  fa: {
    collection: 'مجموعه نوشیدنی‌ها', coldBar: 'دنیای کلدبار', about: 'درباره',
    heroKicker: 'دفتر مستقل نوشیدنی‌ها',
    heroTitle: 'دنیای کلدبار',
    heroSubtitle: 'آرشیوی شخصی از تجربه‌های نوشیدنی، ترکیب‌های سنجیده و هنر ساخت نوشیدنی‌های سرد.',
    heroButton: 'دیدن مجموعه',
    aboutTitle: 'فراتر از یک لیوان',
    aboutText: 'Cold Bar Lab فضایی شخصی برای کشف طعم، بافت، مواد اولیه و ایده‌های پشت نوشیدنی‌های سرد است. هر ترکیب فرصتی برای تجربه کردن، مشاهده و کشف چیزهای تازه است.',
    archiveTitle: 'مجموعه نوشیدنی‌ها', archiveSubtitle: 'آرشیوی در حال رشد از ایده‌ها، تجربه‌ها و طعم‌ها.',
    explore: 'مشاهده نوشیدنی', back: 'بازگشت به مجموعه',
    story: 'داستان نوشیدنی', profile: 'پروفایل طعمی', architecture: 'معماری نوشیدنی', recipe: 'دستور تهیه و سرو',
    acidity: 'اسیدیته', sweetness: 'شیرینی', bitterness: 'تلخی', body: 'بادی', astringency: 'گسی', carbonation: 'گازدار بودن',
    aroma: 'عطر', texture: 'بافت', finish: 'پایان طعم', ingredients: 'مواد اولیه', preparation: 'روش تهیه', presentation: 'سرو و ارائه',
    notesTitle: 'دنیای کلدبار', notesIntro: 'یادداشت‌ها، مشاهده‌ها و جست‌وجوهایی از دنیای نوشیدنی‌های سرد.',
    readMore: 'ادامه مطلب', close: 'بستن', footerText: 'آرشیوی شخصی از تجربه‌های نوشیدنی.',
    instagram: 'اینستاگرام', telegram: 'تلگرام', email: 'ایمیل', home: 'خانه',
    noNotes: 'یادداشت‌های جدید در این بخش قرار خواهند گرفت.', emptySection: 'این بخش بعداً تکمیل خواهد شد.',
    emptyDescription: 'توضیحات این نوشیدنی بعداً اضافه خواهد شد.',
    eyebrowLab: '۰۱ / آزمایشگاه', eyebrowArchive: '۰۲ / آرشیو', eyebrowNotes: '۰۳ / یادداشت‌ها و کشف‌ها',
    curated: 'گزیده‌ای از آزمایشگاه', chooseLanguage: 'زبان خود را انتخاب کنید'
  }
};

const notes = [];
const profileMetrics = ['acidity', 'sweetness', 'bitterness', 'body', 'astringency', 'carbonation'];

function getInitialLanguage() {
  try {
    const saved = localStorage.getItem('coldbar-language');
    return saved === 'en' || saved === 'fa' ? saved : null;
  } catch (error) { return null; }
}

function MartiniIcon({ size = 44, className = 'brand-icon' }) {
  return (
    <svg className={className} width={size} height={size * 1.2} viewBox="0 0 48 58" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`cb-liquid-${size}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c79a4b" stopOpacity=".95" />
          <stop offset="1" stopColor="#8f1d33" stopOpacity=".95" />
        </linearGradient>
      </defs>
      {/* liquid */}
      <path d="M11.4 15.5h25.2L24 29.4 11.4 15.5Z" fill={`url(#cb-liquid-${size})`} />
      {/* glass */}
      <path d="M5 8h38L24 30 5 8Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M24 30v21M14 52h20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      {/* highlight */}
      <path d="M12 11.5l6.5 7.6" stroke="#fff" strokeOpacity=".7" strokeWidth="1.4" strokeLinecap="round" />
      {/* pick + olive */}
      <path d="M30 3l-8.5 19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="26.2" cy="12.4" r="3.3" fill="#6b7f3a" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="26.9" cy="11.6" r=".9" fill="#b9402f" />
    </svg>
  );
}

function Backdrop() {
  return (
    <>
      <div className="bg-base" aria-hidden="true" />
      <div className="bg-sharp" aria-hidden="true" />
      <div className="bg-veil" aria-hidden="true" />
    </>
  );
}

function Arrow({ children = '↗' }) {
  return <span className="arrow" aria-hidden="true">{children}</span>;
}

function App() {
  const [language, setLanguage] = useState(getInitialLanguage());
  const [page, setPage] = useState('home');
  const [selectedDrink, setSelectedDrink] = useState(null);
  const [openNote, setOpenNote] = useState(null);
  const t = content[language || 'en'];
  const isPersian = language === 'fa';

  useEffect(() => {
    if (!language) return;
    document.documentElement.lang = language;
    document.documentElement.dir = isPersian ? 'rtl' : 'ltr';
    try { localStorage.setItem('coldbar-language', language); } catch (error) {}
  }, [language, isPersian]);

  useEffect(() => { window.scrollTo(0, 0); }, [page, selectedDrink]);

  function goHome() { setPage('home'); setSelectedDrink(null); setOpenNote(null); }
  function openDrink(drink) { setSelectedDrink(drink); setPage('drink'); }
  function openWorld() { setSelectedDrink(null); setPage('world'); }
  function openHomeSection(section) {
    setPage('home');
    setSelectedDrink(null);
    setTimeout(() => {
      const element = document.getElementById(section);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }

  if (!language) {
    return (
      <div className="language-screen">
        <Backdrop />
        <div className="language-panel">
          <MartiniIcon size={52} />
          <p className="eyebrow">COLD BAR LAB</p>
          <h1>Choose your language</h1>
          <p className="language-sub" lang="fa" dir="rtl">زبان خود را انتخاب کنید</p>
          <div className="language-options">
            <button lang="en" onClick={() => setLanguage('en')}>English</button>
            <button lang="fa" onClick={() => setLanguage('fa')}>فارسی</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`site ${isPersian ? 'persian-site' : 'english-site'}`}>
      <Backdrop />
      <header className="site-header">
        <button className="brand" onClick={goHome} aria-label="Cold Bar Lab home">
          <MartiniIcon size={36} />
          <span className="brand-copy"><strong>Cold<br />Bar Lab</strong><small>BEYOND THE GLASS</small></span>
        </button>
        <nav className="main-nav" aria-label="Main navigation">
          <button onClick={() => openHomeSection('collection')}>{t.collection}</button>
          <button onClick={openWorld}>{t.coldBar}</button>
          <button onClick={() => openHomeSection('about')}>{t.about}</button>
        </nav>
        <button className="language-switch" onClick={() => setLanguage(isPersian ? 'en' : 'fa')} aria-label={isPersian ? 'Switch to English' : 'تغییر به فارسی'} title={isPersian ? 'English' : 'فارسی'}>{isPersian ? 'EN' : 'فا'}</button>
      </header>

      {page === 'home' && (
        <main>
          <section className="hero" id="home">
            <div className="hero-copy">
              <p className="eyebrow hero-kicker">{t.heroKicker}</p>
              <h1>{t.heroTitle}</h1>
              <p className="hero-subtitle">{t.heroSubtitle}</p>
              <button className="primary-button" onClick={() => openHomeSection('collection')}>{t.heroButton}<Arrow /></button>
            </div>
                      </section>

          <section className="about-section panel section-wrap" id="about">
            <div className="section-heading about-heading">
              <p className="eyebrow">{t.eyebrowLab}</p>
              <h2>{t.aboutTitle}</h2>
            </div>
            <div className="about-content">
              <p>{t.aboutText}</p>
              <div className="about-world">
                <h3>{t.notesTitle}</h3>
                <p>{t.notesIntro}</p>
                <button className="text-button" onClick={openWorld}>{t.readMore}<Arrow /></button>
              </div>
            </div>
          </section>

          <section className="collection-section section-wrap" id="collection">
            <div className="collection-intro panel">
              <p className="eyebrow">{t.eyebrowArchive}</p>
              <h2>{t.archiveTitle}</h2>
              <span className="heading-rule" />
              <p>{t.archiveSubtitle}</p>
              <span className="collection-index">{t.curated}</span>
            </div>
            <div className="drink-grid">
              {drinks.map((drink) => (
                <article className="drink-card" key={drink.id} style={{ '--accent-rgb': drink.accent }}>
                  <button className="drink-image-button" onClick={() => openDrink(drink)} aria-label={drink.name}>
                    <span className="drink-image-wrap"><img src={drink.image} alt={drink.name} loading="lazy" /></span>
                    <span className="card-open" aria-hidden="true"><Arrow /></span>
                  </button>
                  <div className="drink-card-content">
                    <div className="card-meta"><span>{drink.number}</span><span>{drink.category}</span></div>
                    <h3>{drink.name}</h3>
                    <button className="text-button" onClick={() => openDrink(drink)}>{t.explore}<Arrow /></button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </main>
      )}

      {page === 'drink' && selectedDrink && (
        <main className="detail-page section-wrap">
          <button className="back-button" onClick={goHome}><Arrow>←</Arrow> {t.back}</button>
          <section className="drink-detail-hero" style={{ '--accent-rgb': selectedDrink.accent }}>
            <div className="detail-image"><img src={selectedDrink.image} alt={selectedDrink.name} /></div>
            <div className="detail-intro">
              <p className="eyebrow">{selectedDrink.number} / {selectedDrink.category}</p>
              <h1>{selectedDrink.name}</h1>
              <p>{selectedDrink.description[language] || t.emptyDescription}</p>
            </div>
          </section>
          <div className="detail-sections">
            <DetailSection number="01" title={t.story} content={selectedDrink.story[language]} empty={t.emptySection} />
            <FlavorProfile profile={selectedDrink.profile} language={language} labels={t} />
            <DetailSection number="03" title={t.architecture} content={selectedDrink.architecture[language]} empty={t.emptySection} />
            <RecipeSection drink={selectedDrink} language={language} labels={t} />
          </div>
          {selectedDrink.gallery.length > 0 && <div className="detail-gallery">{selectedDrink.gallery.slice(0, 2).map((image, index) => <img key={index} src={image} alt={selectedDrink.name} />)}</div>}
        </main>
      )}

      {page === 'world' && (
        <main className="world-page section-wrap">
          <button className="back-button" onClick={goHome}><Arrow>←</Arrow> {t.home}</button>
          <div className="section-heading world-heading panel"><p className="eyebrow">{t.eyebrowNotes}</p><h1>{t.notesTitle}</h1><p>{t.notesIntro}</p></div>
          {notes.length === 0 ? <p className="empty-notes panel">{t.noNotes}</p> : (
            <div className="notes-list">{notes.map((note) => (
              <article className="note-item panel" key={note.id}>
                <button className="note-toggle" onClick={() => setOpenNote(openNote === note.id ? null : note.id)}>
                  <span><small>{note.category}</small><strong>{note.title[language]}</strong><span>{note.preview[language]}</span></span><span>{openNote === note.id ? '−' : '+'}</span>
                </button>
                {openNote === note.id && <div className="note-body">{note.body[language]}</div>}
              </article>
            ))}</div>
          )}
        </main>
      )}

      <footer className="site-footer">
        <div className="footer-brand"><MartiniIcon size={30} /><div><h3>Cold Bar Lab</h3><p>{t.footerText}</p></div></div>
        <div className="footer-links">
          <a href="https://www.instagram.com/tahminesamii" target="_blank" rel="noopener noreferrer">{t.instagram}</a>
          <a href="https://t.me/Tahminesamii" target="_blank" rel="noopener noreferrer">{t.telegram}</a>
          <a href="mailto:tahmine98s@gmail.com">{t.email}</a>
        </div>
      </footer>
    </div>
  );
}

function DetailSection({ number, title, content, empty }) {
  const hasContent = Boolean(content && content.trim());
  return (
    <section className="detail-section">
      <div className="detail-section-heading">{number && <span className="detail-section-number">{number}</span>}<h2>{title}</h2></div>
      <p className={hasContent ? '' : 'placeholder-text'}>{hasContent ? content : empty}</p>
    </section>
  );
}

function FlavorProfile({ profile, language, labels }) {
  const sensory = [
    { id: 'aroma', value: profile.aroma }, { id: 'texture', value: profile.texture }, { id: 'finish', value: profile.finish }
  ];
  return (
    <section className="detail-section flavor-profile-section">
      <div className="detail-section-heading"><span className="detail-section-number">02</span><h2>{labels.profile}</h2></div>
      <div className="flavor-metrics">
        {profileMetrics.map((id) => {
          const value = profile[id];
          return <div className="flavor-metric" key={id}>
            <div className="flavor-metric-label"><span>{labels[id]}</span><span className="metric-value">{value === null ? '—' : `${value}/5`}</span></div>
            <div className="flavor-scale" role="img" aria-label={`${labels[id]}: ${value === null ? 'Not specified' : `${value} out of 5`}`}>
              {[1, 2, 3, 4, 5].map((step) => <span key={step} className={value !== null && step <= value ? 'flavor-scale-step active' : 'flavor-scale-step'} />)}
            </div>
          </div>;
        })}
      </div>
      <div className="sensory-notes">{sensory.map(({ id, value }) => (
        <div className="sensory-note" key={id}><h3>{labels[id]}</h3><p className={value && value[language] ? '' : 'placeholder-text'}>{value && value[language] ? value[language] : labels.emptySection}</p></div>
      ))}</div>
      <p className="profile-caption">{language === 'fa' ? 'این مقیاس‌ها توصیفی و کیفی هستند، نه اندازه‌گیری آزمایشگاهی.' : 'These scales describe the sensory experience qualitatively, not as laboratory measurements.'}</p>
    </section>
  );
}

function RecipeSection({ drink, language, labels }) {
  const ingredients = drink.ingredients || [];
  const preparation = drink.preparation[language];
  const presentation = drink.presentation[language];
  return (
    <section className="detail-section recipe-section">
      <div className="detail-section-heading"><span className="detail-section-number">04</span><h2>{labels.recipe}</h2></div>
      <div className="recipe-subsection"><h3>{labels.ingredients}</h3>
        {ingredients.length ? <ul>{ingredients.map((item, index) => <li key={index}><span>{item.name[language]}</span>{item.amount && <span>{typeof item.amount === 'string' ? item.amount : item.amount[language]}</span>}</li>)}</ul> : <p className="placeholder-text">{labels.emptySection}</p>}
      </div>
      <div className="recipe-subsection"><h3>{labels.preparation}</h3><p className={preparation ? '' : 'placeholder-text'}>{preparation || labels.emptySection}</p></div>
      <div className="recipe-subsection"><h3>{labels.presentation}</h3><p className={presentation ? '' : 'placeholder-text'}>{presentation || labels.emptySection}</p></div>
    </section>
  );
}

export default App;