<template>
  <!-- Keeping RTL direction -->
  <div
    dir="rtl"
    class="px-4 py-8 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen"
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
          class="relative h-96 perspective-1000 transition-all duration-500 ease-in-out"
          :class="{
            'opacity-0 transform scale-95': !isItemVisible(categoryName, index),
          }"
        >
          <!-- Flip container -->
          <div
            class="relative w-full h-full transition-transform duration-700 transform-style-preserve-3d hover:rotate-y-180"
          >
            <!-- Front of card -->
            <div
              class="absolute w-full h-full backface-hidden rounded-2xl overflow-hidden shadow-lg border"
              :style="{
                background: `linear-gradient(to bottom, ${
                  cardColors[item.category].from
                }, ${cardColors[item.category].to})`,
                borderColor: cardColors[item.category].border,
              }"
            >
              <!-- Character image with dotted background -->
              <div
                class="relative h-64 flex items-center justify-center overflow-hidden"
              >
                <!-- Dotted pattern background -->
                <div class="absolute inset-0 opacity-10">
                  <div
                    class="h-full w-full"
                    :style="{
                      backgroundImage: `radial-gradient(circle, ${
                        cardColors[item.category].dot
                      } 1px, transparent 1px)`,
                      backgroundSize: '15px 15px',
                    }"
                  ></div>
                </div>

                <!-- Character image -->
                <div class="relative z-10">
                  <img
                    :src="item.image"
                    alt=""
                    class="w-32 h-32 object-cover rounded-full border-4 border-white shadow-lg"
                  />
                </div>
              </div>

              <!-- Content area -->
              <div class="p-6">
                <h2
                  class="text-xl font-bold text-center mb-2"
                  :style="{ color: cardColors[item.category].textDark }"
                >
                  {{ item.title }}
                </h2>

                <p
                  class="text-center mb-6"
                  :style="{ color: cardColors[item.category].textMedium }"
                >
                  قل مرحباً لـ {{ item.title }}
                </p>

                <p
                  class="text-center text-sm mb-6"
                  :style="{ color: cardColors[item.category].textLight }"
                >
                  {{ item.description }}
                </p>

                <!-- Tags -->
                <div class="flex flex-wrap justify-center gap-2 mb-6">
                  <span
                    v-for="tag in item.tags"
                    :key="tag"
                    class="text-xs px-3 py-1 rounded-full"
                    :style="{
                      backgroundColor: cardColors[item.category].tagBg,
                      color: cardColors[item.category].tagText,
                    }"
                  >
                    {{ tag }}
                  </span>
                </div>

                <!-- Date -->
                <div
                  class="text-center text-xs mb-6"
                  :style="{ color: cardColors[item.category].textLight }"
                >
                  📅 {{ item.date }}
                </div>

                <!-- Action button -->
                <div class="flex justify-center">
                  <button
                    class="text-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-md"
                    :style="{
                      background: `linear-gradient(to right, ${
                        cardColors[item.category].buttonFrom
                      }, ${cardColors[item.category].buttonTo})`,
                    }"
                  >
                    ابدأ الآن
                  </button>
                </div>
              </div>
            </div>

            <!-- Back of card (Image display) -->
            <div
              class="absolute w-full h-full backface-hidden rounded-2xl overflow-hidden shadow-lg border rotate-y-180"
              :style="{
                background: `linear-gradient(to bottom, ${
                  cardColors[item.category].from
                }, ${cardColors[item.category].to})`,
                borderColor: cardColors[item.category].border,
              }"
            >
              <!-- Full size image with overlay -->
              <div class="relative w-full h-full">
                <img
                  :src="item.image"
                  alt=""
                  class="w-full h-full object-cover"
                />

                <!-- Overlay with information -->
                <div
                  class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-6"
                >
                  <h2 class="text-2xl font-bold text-white mb-2">
                    {{ item.title }}
                  </h2>

                  <p class="text-gray-200 text-sm mb-4">
                    {{ item.description }}
                  </p>

                  <!-- Tags -->
                  <div class="flex flex-wrap gap-2 mb-4">
                    <span
                      v-for="tag in item.tags"
                      :key="tag"
                      class="text-xs bg-gray-700/80 text-gray-100 px-3 py-1 rounded-full"
                    >
                      {{ tag }}
                    </span>
                  </div>

                  <!-- Date -->
                  <div class="text-gray-300 text-xs mb-4">
                    📅 {{ item.date }}
                  </div>

                  <!-- Back button -->
                  <div class="flex justify-center">
                    <button
                      class="bg-white/20 hover:bg-white/30 text-white font-bold py-2 px-6 rounded-full transition-all duration-300 backdrop-blur-sm"
                    >
                      العودة
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Show More button for categories with more than 4 items -->
      <div v-if="categoryItems.length > 4" class="text-center mt-6">
        <button
          @click="toggleShowMore(categoryName)"
          class="px-6 py-2 rounded-full font-medium transition-all duration-300 transform hover:scale-105"
          :style="{
            backgroundColor: expandedCategories[categoryName]
              ? cardColors[categoryName].buttonFrom
              : 'transparent',
            color: expandedCategories[categoryName]
              ? 'white'
              : cardColors[categoryName].textDark,
            border: `2px solid ${cardColors[categoryName].buttonFrom}`,
          }"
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
    from: "#e0f2fe",
    to: "#bae6fd",
    border: "#7dd3fc",
    dot: "#0284c7",
    textDark: "#0c4a6e",
    textMedium: "#075985",
    textLight: "#64748b",
    tagBg: "#bfdbfe",
    tagText: "#1e40af",
    buttonFrom: "#3b82f6",
    buttonTo: "#2563eb",
  },
  nature: {
    from: "#dcfce7",
    to: "#bbf7d0",
    border: "#86efac",
    dot: "#16a34a",
    textDark: "#14532d",
    textMedium: "#15803d",
    textLight: "#64748b",
    tagBg: "#bbf7d0",
    tagText: "#166534",
    buttonFrom: "#22c55e",
    buttonTo: "#16a34a",
  },
  food: {
    from: "#fed7aa",
    to: "#fdba74",
    border: "#fb923c",
    dot: "#ea580c",
    textDark: "#431407",
    textMedium: "#7c2d12",
    textLight: "#64748b",
    tagBg: "#ffedd5",
    tagText: "#9a3412",
    buttonFrom: "#f97316",
    buttonTo: "#ea580c",
  },
  art: {
    from: "#f3e8ff",
    to: "#e9d5ff",
    border: "#d8b4fe",
    dot: "#9333ea",
    textDark: "#4c1d95",
    textMedium: "#6b21a8",
    textLight: "#64748b",
    tagBg: "#ede9fe",
    tagText: "#5b21b6",
    buttonFrom: "#a855f7",
    buttonTo: "#9333ea",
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

// Toggle show more/less for a category
const toggleShowMore = (category) => {
  expandedCategories.value[category] = !expandedCategories.value[category];
};

// Check if an item should be visible
const isItemVisible = (category, index) => {
  return expandedCategories.value[category] || index < 4;
};

// Get the height of a category when collapsed (4 items)
const getCategoryHeight = (category) => {
  // Each card is h-96 (24rem) which is 384px
  // Add gap-8 (2rem) which is 32px
  // For 4 items in a row: 384px + 32px * 3 = 480px
  return 480;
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
/* Custom styles for 3D flip effect */
.perspective-1000 {
  perspective: 1000px;
}

.transform-style-preserve-3d {
  transform-style: preserve-3d;
}

.backface-hidden {
  backface-visibility: hidden;
}

.rotate-y-180 {
  transform: rotateY(180deg);
}
</style>
