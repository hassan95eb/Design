<template>
  <!-- Keeping RTL direction -->
  <div
    dir="rtl"
    class="px-4 py-8 bg-gradient-to-br from-green-50 to-green-100 min-h-screen"
  >
    <h2 class="text-3xl font-bold text-center mb-10 text-gray-800">بخش ۱</h2>

    <!-- Group items by category -->
    <div
      v-for="(categoryItems, categoryName) in groupedItems"
      :key="categoryName"
      class="mb-12"
    >
      <!-- Category header -->
      <h3
        class="text-2xl font-bold mb-6 text-center"
        :style="{ color: cardColors[categoryName].textDark }"
      >
        {{ getCategoryTitle(categoryName) }}
      </h3>

      <div
        class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-6xl mx-auto overflow-hidden transition-all duration-500 ease-in-out"
        :style="{
          maxHeight: expandedCategories[categoryName]
            ? 'none'
            : getCategoryHeight(categoryName) + 'px',
        }"
      >
        <div
          v-for="(item, index) in categoryItems"
          :key="item.id"
          class="relative h-80 transition-all duration-500 ease-in-out"
          :class="{
            'opacity-0 transform scale-95': !isItemVisible(categoryName, index),
          }"
        >
          <!-- Card container -->
          <div
            class="relative w-full h-full bg-white rounded-2xl overflow-hidden shadow-lg flex flex-col p-6 transition-all duration-300 hover:shadow-xl"
          >
            <!-- Title -->
            <h2 class="text-xl font-bold text-center mb-4 text-gray-800">
              {{ item.title }}
            </h2>

            <!-- Description -->
            <p class="text-center text-gray-600 text-sm mb-4 flex-grow">
              {{ item.description.substring(0, 100) }}...
            </p>

            <!-- Frog illustration at the bottom -->
            <div class="flex justify-center mt-auto">
              <div
                class="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center"
              >
                <span class="text-2xl">🐸</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Show More button for categories with more than 4 items -->
      <div v-if="categoryItems.length > 4" class="text-center mt-6">
        <button
          @click="toggleShowMore(categoryName)"
          class="px-6 py-2 rounded-full font-medium transition-all duration-300 transform hover:scale-105 bg-green-500 text-white"
        >
          {{
            expandedCategories[categoryName] ? "مشاهده کمتر" : "مشاهده بیشتر"
          }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";

// Define a color palette for each category
const cardColors = ref({
  technology: {
    from: "#FEF3C7", // Yellow
    to: "#FDE68A",
    border: "#F59E0B",
    dot: "#D97706",
    textDark: "#92400E",
    textMedium: "#B45309",
    textLight: "#78350F",
    tagBg: "#FEF3C7",
    tagText: "#92400E",
    buttonFrom: "#F59E0B",
    buttonTo: "#D97706",
  },
  nature: {
    from: "#D1FAE5", // Green
    to: "#A7F3D0",
    border: "#10B981",
    dot: "#059669",
    textDark: "#064E3B",
    textMedium: "#047857",
    textLight: "#065F46",
    tagBg: "#D1FAE5",
    tagText: "#064E3B",
    buttonFrom: "#10B981",
    buttonTo: "#059669",
  },
  food: {
    from: "#FECACA", // Red
    to: "#FCA5A5",
    border: "#EF4444",
    dot: "#DC2626",
    textDark: "#7F1D1D",
    textMedium: "#B91C1C",
    textLight: "#991B1B",
    tagBg: "#FECACA",
    tagText: "#7F1D1D",
    buttonFrom: "#EF4444",
    buttonTo: "#DC2626",
  },
  art: {
    from: "#DBEAFE", // Blue
    to: "#BFDBFE",
    border: "#3B82F6",
    dot: "#2563EB",
    textDark: "#1E3A8A",
    textMedium: "#1D4ED8",
    textLight: "#1E40AF",
    tagBg: "#DBEAFE",
    tagText: "#1E3A8A",
    buttonFrom: "#3B82F6",
    buttonTo: "#2563EB",
  },
});

// Track which categories are expanded
const expandedCategories = ref({
  technology: false,
  nature: false,
  food: false,
  art: false,
});

// Store category heights for animation
const categoryHeights = ref({});

// Your items array, now with a 'category' property added to each item
const items = ref([
  {
    title: "آیتم ۱",
    description:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
    id: 1,
    image: "https://picsum.photos/200/200?random=1",
    tags: ["برچسب۱", "برچسب۲"],
    date: "۱۴۰۲-۱۰-۱۱",
    category: "technology",
  },
  {
    title: "آیتم ۲",
    description:
      "چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است.",
    id: 2,
    image: "https://picsum.photos/200/200?random=2",
    tags: ["برچسب۳", "برچسب۴"],
    date: "۱۴۰۲-۱۱-۱۲",
    category: "nature",
  },
  {
    title: "آیتم ۳",
    description:
      "برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد.",
    id: 3,
    image: "https://picsum.photos/200/200?random=3",
    tags: ["برچسب۵", "برچسب۶"],
    date: "۱۴۰۲-۱۲-۱۰",
    category: "food",
  },
  {
    title: "آیتم ۴",
    description:
      "کتابهای زیادی در شصت و سه درصد گذشته، حال و آینده شناخت فراوان جامعه و متخصصان را می طلبد.",
    id: 4,
    image: "https://picsum.photos/200/200?random=4",
    tags: ["برچسب۷", "برچسب۸"],
    date: "۱۴۰۳-۰۱-۱۲",
    category: "art",
  },
  {
    title: "آیتم ۵",
    description:
      "تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی و فرهنگ پیشرو در زبان فارسی ایجاد کرد.",
    id: 5,
    image: "https://picsum.photos/200/200?random=5",
    tags: ["برچسب۹", "برچسب۱۰"],
    date: "۱۴۰۳-۰۲-۱۱",
    category: "technology",
  },
  {
    title: "آیتم ۶",
    description:
      "در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها و شرایط سخت تایپ به پایان رسد.",
    id: 6,
    image: "https://picsum.photos/200/200?random=6",
    tags: ["برچسب۱۱", "برچسب۱۲"],
    date: "۱۴۰۳-۰۳-۱۲",
    category: "nature",
  },
  {
    title: "آیتم ۷",
    description:
      "طراحی گرافیک از این متن به عنوان عنصری از ترکیب بندی برای پر کردن صفحه و ارایه اولیه شکل ظاهری محتوا استفاده می نماید.",
    id: 7,
    image: "https://picsum.photos/200/200?random=7",
    tags: ["برچسب۱۳", "برچسب۱۴"],
    date: "۱۴۰۳-۰۴-۰۵",
    category: "art",
  },
  {
    title: "آیتم ۸",
    description:
      "این متن به نظر می رسد تا حدی نامفهوم، ولی این امر ناشی از این است که سر و ته آن درست در جای خود قرار گرفته است.",
    id: 8,
    image: "https://picsum.photos/200/200?random=8",
    tags: ["برچسب۱۵", "برچسب۱۶"],
    date: "۱۴۰۳-۰۴-۲۲",
    category: "food",
  },
  {
    title: "آیتم ۹",
    description:
      "همه اینها نشان می دهد که شاید طراحان گرافیک باید ابزارهای دیگری نیز فرا بگیرند.",
    id: 9,
    image: "https://picsum.photos/200/200?random=9",
    tags: ["برچسب۱۷", "برچسب۱۸"],
    date: "۱۴۰۳-۰۵-۱۰",
    category: "technology",
  },
  {
    title: "آیتم ۱۰",
    description:
      "در نسخه های جدید نرم افزارهای ساخت محتوا، پشتیبانی از این متن در سایر زبان ها مانند فارسی نیز اضافه شده است.",
    id: 10,
    image: "https://picsum.photos/200/200?random=10",
    tags: ["برچسب۱۹", "برچسب۲۰"],
    date: "۱۴۰۳-۰۶-۰۳",
    category: "nature",
  },
  {
    title: "آیتم ۱۱",
    description:
      "محتوای دیجیتال باید بر اساس نیاز کاربران و تجربه خواندن آنها طراحی شود، نه تنها بر اساس زیبایی ظاهری.",
    id: 11,
    image: "https://picsum.photos/200/200?random=11",
    tags: ["برچسب۲۱", "برچسب۲۲"],
    date: "۱۴۰۳-۰۶-۲۸",
    category: "art",
  },
  {
    title: "آیتم ۱۲",
    description:
      "اینترنت همیشه مکانی برای انتشار مطالب بی‌ربط نبوده، بلکه فضایی برای تبادل ایده‌های اصیل است.",
    id: 12,
    image: "https://picsum.photos/200/200?random=12",
    tags: ["برچسب۲۳", "برچسب۲۴"],
    date: "۱۴۰۳-۰۷-۱۴",
    category: "food",
  },
  {
    title: "آیتم ۱۳",
    description:
      "طراحی ریسپانسیو امروزه یک الزام است، نه یک گزینه. کاربران از دستگاه‌های متنوعی استفاده می‌کنند.",
    id: 13,
    image: "https://picsum.photos/200/200?random=13",
    tags: ["برچسب۲۵", "برچسب۲۶"],
    date: "۱۴۰۳-۰۸-۰۲",
    category: "technology",
  },
  {
    title: "آیتم ۱۴",
    description:
      "یک طراح خوب باید بداند که محتوا مانند یک رودخانه است؛ باید جریان مناسبی داشته باشد.",
    id: 14,
    image: "https://picsum.photos/200/200?random=14",
    tags: ["برچسب۲۷", "برچسب۲۸"],
    date: "۱۴۰۳-۰۸-۲۱",
    category: "nature",
  },
  {
    title: "آیتم ۱۵",
    description:
      "زمانی که فونت مناسب انتخاب شود، خوانایی متن چند برابر افزایش می‌یابد و تجربه کاربر بهبود می‌یابد.",
    id: 15,
    image: "https://picsum.photos/200/200?random=15",
    tags: ["برچسب۲۹", "برچسب۳۰"],
    date: "۱۴۰۳-۰۹-۱۰",
    category: "art",
  },
  {
    title: "آیتم ۱۶",
    description:
      "رنگ‌ها باید با توجه به فرهنگ و روانشناسی کاربر انتخاب شوند، نه صرفاً بر اساس سلیقه شخصی.",
    id: 16,
    image: "https://picsum.photos/200/200?random=16",
    tags: ["برچسب۳۱", "برچسب۳۲"],
    date: "۱۴۰۳-۱۰-۰۵",
    category: "food",
  },
  {
    title: "آیتم ۱۷",
    description:
      "هوش مصنوعی امروزه می‌تواند در تولید محتوا، طراحی و حتی کدنویسی کمک شایانی کند.",
    id: 17,
    image: "https://picsum.photos/200/200?random=17",
    tags: ["برچسب۳۳", "برچسب۳۴"],
    date: "۱۴۰۳-۱۰-۲۹",
    category: "technology",
  },
  {
    title: "آیتم ۱۸",
    description:
      "داده‌ها گنجینه‌ای هستند که باید با ابزارهای درست کشف و تفسیر شوند.",
    id: 18,
    image: "https://picsum.photos/200/200?random=18",
    tags: ["برچسب۳۵", "برچسب۳۶"],
    date: "۱۴۰۳-۱۱-۱۸",
    category: "nature",
  },
  {
    title: "آیتم ۱۹",
    description:
      "کاربران به دنبال سادگی و شفافیت هستند؛ پیچیدگی بی‌مورد آن‌ها را از صفحه دور می‌کند.",
    id: 19,
    image: "https://picsum.photos/200/200?random=19",
    tags: ["برچسب۳۷", "برچسب۳۸"],
    date: "۱۴۰۴-۰۱-۰۷",
    category: "art",
  },
  {
    title: "آیتم ۲۰",
    description:
      "در پایان، هدف هر طراحی باید ایجاد ارزش برای کاربر باشد، نه فقط زیبایی ظاهری.",
    id: 20,
    image: "https://picsum.photos/200/200?random=20",
    tags: ["برچسب۳۹", "برچسب۴۰"],
    date: "۱۴۰۴-۰۲-۲۰",
    category: "food",
  },
  // New items 21-40
  {
    title: "آیتم ۲۱",
    description:
      "توسعه نرم‌افزار یک فرآیند خلاقانه است که نیاز به تفکر منطقی و نوآوری دارد.",
    id: 21,
    image: "https://picsum.photos/200/200?random=21",
    tags: ["برچسب۴۱", "برچسب۴۲"],
    date: "۱۴۰۴-۰۳-۰۵",
    category: "technology",
  },
  {
    title: "آیتم ۲۲",
    description:
      "حفاظت از محیط زیست مسئولیت همگی ماست و باید در زندگی روزمره خود به آن توجه کنیم.",
    id: 22,
    image: "https://picsum.photos/200/200?random=22",
    tags: ["برچسب۴۳", "برچسب۴۴"],
    date: "۱۴۰۴-۰۳-۱۵",
    category: "nature",
  },
  {
    title: "آیتم ۲۳",
    description:
      "آشپزی هنری است که با ترکیب مواد اولیه مختلف، طعم‌های جدیدی خلق می‌کند.",
    id: 23,
    image: "https://picsum.photos/200/200?random=23",
    tags: ["برچسب۴۵", "برچسب۴۶"],
    date: "۱۴۰۴-۰۳-۲۵",
    category: "food",
  },
  {
    title: "آیتم ۲۴",
    description:
      "هنر تجلی احساسات و افکار انسان است که از طریق رسانه‌های مختلف به نمایش گذاشته می‌شود.",
    id: 24,
    image: "https://picsum.photos/200/200?random=24",
    tags: ["برچسب۴۷", "برچسب۴۸"],
    date: "۱۴۰۴-۰۴-۰۵",
    category: "art",
  },
  {
    title: "آیتم ۲۵",
    description:
      "هوش مصنوعی در حال تغییر دنیای ماست و تأثیر آن بر تمام جنبه‌های زندگی روزمره مشهود است.",
    id: 25,
    image: "https://picsum.photos/200/200?random=25",
    tags: ["برچسب۴۹", "برچسب۵۰"],
    date: "۱۴۰۴-۰۴-۱۵",
    category: "technology",
  },
  {
    title: "آیتم ۲۶",
    description:
      "کوهستان‌ها و جنگل‌ها مکان‌های مقدسی هستند که باید از آن‌ها محافظت کنیم.",
    id: 26,
    image: "https://picsum.photos/200/200?random=26",
    tags: ["برچسب۵۱", "برچسب۵۲"],
    date: "۱۴۰۴-۰۴-۲۵",
    category: "nature",
  },
  {
    title: "آیتم ۲۷",
    description:
      "غذاهای سنتی هر فرهنگی بخشی از میراث فرهنگی آن جامعه محسوب می‌شوند.",
    id: 27,
    image: "https://picsum.photos/200/200?random=27",
    tags: ["برچسب۵۳", "برچسب۵۴"],
    date: "۱۴۰۴-۰۵-۰۵",
    category: "food",
  },
  {
    title: "آیتم ۲۸",
    description:
      "موسیقی زبان جهانی احساسات است که مرزهای زبانی و فرهنگی را در می‌نوردد.",
    id: 28,
    image: "https://picsum.photos/200/200?random=28",
    tags: ["برچسب۵۵", "برچسب۵۶"],
    date: "۱۴۰۴-۰۵-۱۵",
    category: "art",
  },
  {
    title: "آیتم ۲۹",
    description:
      "امنیت سایبری یکی از مهم‌ترین چالش‌های دنیای دیجیتال امروز است.",
    id: 29,
    image: "https://picsum.photos/200/200?random=29",
    tags: ["برچسب۵۷", "برچسب۵۸"],
    date: "۱۴۰۴-۰۵-۲۵",
    category: "technology",
  },
  {
    title: "آیتم ۳۰",
    description:
      "اقیانوس‌ها بزرگ‌ترین اکوسیستم کره زمین هستند و نقش حیاتی در تنظیم آب و هوا دارند.",
    id: 30,
    image: "https://picsum.photos/200/200?random=30",
    tags: ["برچسب۵۹", "برچسب۶۰"],
    date: "۱۴۰۴-۰۶-۰۵",
    category: "nature",
  },
  {
    title: "آیتم ۳۱",
    description:
      "آشپزی با مواد ارگانیک و تازه هم برای سلامتی بهتر است و هم طعم غذایی را بهبود می‌بخشد.",
    id: 31,
    image: "https://picsum.photos/200/200?random=31",
    tags: ["برچسب۶۱", "برچسب۶۲"],
    date: "۱۴۰۴-۰۶-۱۵",
    category: "food",
  },
  {
    title: "آیتم ۳۲",
    description:
      "عکاسی هنر ثبت لحظه‌های زیبا و انتقال احساسات از طریق تصاویر است.",
    id: 32,
    image: "https://picsum.photos/200/200?random=32",
    tags: ["برچسب۶۳", "برچسب۶۴"],
    date: "۱۴۰۴-۰۶-۲۵",
    category: "art",
  },
  {
    title: "آیتم ۳۳",
    description:
      "بلاکچین فناوری نوظاهوری است که پتانسیل تغییر بسیاری از صنایع را دارد.",
    id: 33,
    image: "https://picsum.photos/200/200?random=33",
    tags: ["برچسب۶۵", "برچسب۶۶"],
    date: "۱۴۰۴-۰۷-۰۵",
    category: "technology",
  },
  {
    title: "آیتم ۳۴",
    description:
      "حیات وحش بخش مهمی از تنوع زیستی کره زمین است و باید از آن محافظت شود.",
    id: 34,
    image: "https://picsum.photos/200/200?random=34",
    tags: ["برچسب۶۷", "برچسب۶۸"],
    date: "۱۴۰۴-۰۷-۱۵",
    category: "nature",
  },
  {
    title: "آیتم ۳۵",
    description:
      "نوشیدن آب کافی و مصرف میوه‌ها و سبزیجات تازه پایه‌های یک رژیم غذایی سالم هستند.",
    id: 35,
    image: "https://picsum.photos/200/200?random=35",
    tags: ["برچسب۶۹", "برچسب۷۰"],
    date: "۱۴۰۴-۰۷-۲۵",
    category: "food",
  },
  {
    title: "آیتم ۳۶",
    description:
      "ادبیات آینه‌ای است که فرهنگ، تاریخ و ارزش‌های یک جامعه را منعکس می‌کند.",
    id: 36,
    image: "https://picsum.photos/200/200?random=36",
    tags: ["برچسب۷۱", "برچسب۷۲"],
    date: "۱۴۰۴-۰۸-۰۵",
    category: "art",
  },
  {
    title: "آیتم ۳۷",
    description:
      "اینترنت اشیاء در حال ایجاد ارتباطی هوشمند بین دستگاه‌ها و اشیاء اطراف ماست.",
    id: 37,
    image: "https://picsum.photos/200/200?random=37",
    tags: ["برچسب۷۳", "برچسب۷۴"],
    date: "۱۴۰۴-۰۸-۱۵",
    category: "technology",
  },
  {
    title: "آیتم ۳۸",
    description:
      "منابع طبیعی محدود هستند و استفاده پایدار از آن‌ها برای نسل‌های آینده ضروری است.",
    id: 38,
    image: "https://picsum.photos/200/200?random=38",
    tags: ["برچسب۷۵", "برچسب۷۶"],
    date: "۱۴۰۴-۰۸-۲۵",
    category: "nature",
  },
  {
    title: "آیتم ۳۹",
    description:
      "ادویه‌ها جادوی آشپزی هستند که می‌توانند یک غذای ساده را به یک تجربه به یاد ماندنی تبدیل کنند.",
    id: 39,
    image: "https://picsum.photos/200/200?random=39",
    tags: ["برچسب۷۷", "برچسب۷۸"],
    date: "۱۴۰۴-۰۹-۰۵",
    category: "food",
  },
  {
    title: "آیتم ۴۰",
    description:
      "معماری ترکیبی از هنر و علم است که فضاهی را برای زندگی و کار انسان‌ها خلق می‌کند.",
    id: 40,
    image: "https://picsum.photos/200/200?random=40",
    tags: ["برچسب۷۹", "برچسب۸۰"],
    date: "۱۴۰۴-۰۹-۱۵",
    category: "art",
  },
]);

// Group items by category
const groupedItems = computed(() => {
  const categories = ["technology", "nature", "food", "art"];
  const result = {};

  // Initialize result with all categories
  categories.forEach((category) => {
    result[category] = [];
  });

  // Group items by category
  items.value.forEach((item) => {
    if (result[item.category]) {
      result[item.category].push(item);
    }
  });

  return result;
});

// Get category title in Persian
const getCategoryTitle = (category) => {
  const titles = {
    technology: "فناوری",
    nature: "طبیعت",
    food: "غذا",
    art: "هنر",
  };
  return titles[category] || category;
};

// Get category icon
const getCategoryIcon = (category) => {
  const icons = {
    technology: "📦", // Box icon
    nature: "♻️", // Recycle icon
    food: "👥", // Team icon
    art: "👤", // Person icon
  };
  return icons[category] || "📄";
};

// Toggle show more/less for a category
const toggleShowMore = (category) => {
  expandedCategories.value[category] = !expandedCategories.value[category];
};

// Check if an item should be visible
const isItemVisible = (category, index) => {
  return expandedCategories.value[category] || index < 4;
};

const getCategoryHeight = (category) => {
  return 416;
};

// Calculate category heights after component is mounted
onMounted(() => {
  // Initialize category heights
  Object.keys(groupedItems.value).forEach((category) => {
    categoryHeights.value[category] = getCategoryHeight(category);
  });
});
</script>

<style>
/* Line clamp for text truncation */
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
