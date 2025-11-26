<template>
  <!-- Keeping RTL direction -->
  <div
    dir="rtl"
    class="px-4 py-4 bg-[linear-gradient(360deg,#fff_0%,#D0EDF7_100%)] min-h-screen"
  >
    <h2 class="text-3xl font-bold text-center mb-10 text-gray-800">بخش ۱</h2>

    <!-- All items in one section -->
    <div class="mb-12">
      <div
        class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 max-w-6xl mx-auto overflow-hidden transition-all duration-500 ease-in-out"
        :style="{
          maxHeight: expanded ? 'none' : collapsedHeight + 'px',
        }"
      >
        <div
          v-for="(item, index) in items"
          :key="item.id"
          class="relative h-96 perspective-1000 transition-all duration-500 ease-in-out px-2 py-4"
          :class="{
            'opacity-0 transform scale-95': !isItemVisible(index),
          }"
        >
          <!-- Flip container -->
          <div
            class="relative w-full h-full transition-transform duration-700 transform-style-preserve-3d hover:rotate-y-180"
          >
            <!-- Front of card -->
            <div
              class="absolute w-full h-full backface-hidden rounded-2xl overflow-hidden shadow-lg border border-gray-200 bg-white"
            >
              <!-- Content area -->
              <div class="p-6 h-full flex flex-col">
                <div class="mx-auto">
                  <img
                    :src="item.image"
                    alt=""
                    class="w-32 h-32 object-cover rounded-full border-3 border-white shadow-lg"
                  />
                </div>
                <h2 class="text-2xl font-bold text-center mb-4 text-gray-800">
                  {{ item.title }}
                </h2>

                <div class="grow mb-4">
                  <p class="text-center text-sm text-gray-500 leading-relaxed">
                    {{ item.description.slice(0, 50) + "..." }}
                  </p>
                </div>

                <!-- Tags -->
                <div class="flex flex-wrap justify-center gap-2 mb-4">
                  <span
                    v-for="tag in item.tags"
                    :key="tag"
                    class="text-xs px-3 py-1 rounded-full bg-green-100 text-green-800"
                  >
                    {{ tag }}
                  </span>
                </div>

                <!-- Date -->
                <div class="text-center text-xs mb-4 text-gray-500">
                  📅 {{ item.date }}
                </div>
              </div>
            </div>

            <!-- Back of card (Image display) -->
            <div
              class="absolute w-full h-full backface-hidden rounded-2xl overflow-hidden shadow-lg border border-gray-200 bg-white rotate-y-180"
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
                      دکمه
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Show More button -->
      <div class="text-center mt-1">
        <button
          @click="toggleShowMore"
          class="px-6 py-2 rounded-full font-medium transition-all duration-300 transform hover:scale-105 bg-white text-green-600 border-2 border-green-500 hover:bg-green-50"
        >
          {{ expanded ? "مشاهده کمتر" : "مشاهده بیشتر" }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";

// Track if the section is expanded
const expanded = ref(false);

// Height when collapsed (4 rows of items)
const collapsedHeight = ref(0);

// Your items array
const items = ref([
  {
    title: "آیتم ۱",
    description:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
    id: 1,
    image: "https://picsum.photos/200/200?random=1",
    tags: ["برچسب۱", "برچسب۲"],
    date: "۱۴۰۲-۱۰-۱۱",
  },
  {
    title: "آیتم ۲",
    description:
      "چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است.",
    id: 2,
    image: "https://picsum.photos/200/200?random=2",
    tags: ["برچسب۳", "برچسب۴"],
    date: "۱۴۰۲-۱۱-۱۲",
  },
  {
    title: "آیتم ۳",
    description:
      "برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد.",
    id: 3,
    image: "https://picsum.photos/200/200?random=3",
    tags: ["برچسب۵", "برچسب۶"],
    date: "۱۴۰۲-۱۲-۱۰",
  },
  {
    title: "آیتم ۴",
    description:
      "کتابهای زیادی در شصت و سه درصد گذشته، حال و آینده شناخت فراوان جامعه و متخصصان را می طلبد.",
    id: 4,
    image: "https://picsum.photos/200/200?random=4",
    tags: ["برچسب۷", "برچسب۸"],
    date: "۱۴۰۳-۰۱-۱۲",
  },
  {
    title: "آیتم ۵",
    description:
      "تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی و فرهنگ پیشرو در زبان فارسی ایجاد کرد.",
    id: 5,
    image: "https://picsum.photos/200/200?random=5",
    tags: ["برچسب۹", "برچسب۱۰"],
    date: "۱۴۰۳-۰۲-۱۱",
  },
  {
    title: "آیتم ۶",
    description:
      "در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها و شرایط سخت تایپ به پایان رسد.",
    id: 6,
    image: "https://picsum.photos/200/200?random=6",
    tags: ["برچسب۱۱", "برچسب۱۲"],
    date: "۱۴۰۳-۰۳-۱۲",
  },
  {
    title: "آیتم ۷",
    description:
      "طراحی گرافیک از این متن به عنوان عنصری از ترکیب بندی برای پر کردن صفحه و ارایه اولیه شکل ظاهری محتوا استفاده می نماید.",
    id: 7,
    image: "https://picsum.photos/200/200?random=7",
    tags: ["برچسب۱۳", "برچسب۱۴"],
    date: "۱۴۰۳-۰۴-۰۵",
  },
  {
    title: "آیتم ۸",
    description:
      "این متن به نظر می رسد تا حدی نامفهوم، ولی این امر ناشی از این است که سر و ته آن درست در جای خود قرار گرفته است.",
    id: 8,
    image: "https://picsum.photos/200/200?random=8",
    tags: ["برچسب۱۵", "برچسب۱۶"],
    date: "۱۴۰۳-۰۴-۲۲",
  },
  {
    title: "آیتم ۹",
    description:
      "همه اینها نشان می دهد که شاید طراحان گرافیک باید ابزارهای دیگری نیز فرا بگیرند.",
    id: 9,
    image: "https://picsum.photos/200/200?random=9",
    tags: ["برچسب۱۷", "برچسب۱۸"],
    date: "۱۴۰۳-۰۵-۱۰",
  },
  {
    title: "آیتم ۱۰",
    description:
      "در نسخه های جدید نرم افزارهای ساخت محتوا، پشتیبانی از این متن در سایر زبان ها مانند فارسی نیز اضافه شده است.",
    id: 10,
    image: "https://picsum.photos/200/200?random=10",
    tags: ["برچسب۱۹", "برچسب۲۰"],
    date: "۱۴۰۳-۰۶-۰۳",
  },
  {
    title: "آیتم ۱۱",
    description:
      "محتوای دیجیتال باید بر اساس نیاز کاربران و تجربه خواندن آنها طراحی شود، نه تنها بر اساس زیبایی ظاهری.",
    id: 11,
    image: "https://picsum.photos/200/200?random=11",
    tags: ["برچسب۲۱", "برچسب۲۲"],
    date: "۱۴۰۳-۰۶-۲۸",
  },
  {
    title: "آیتم ۱۲",
    description:
      "اینترنت همیشه مکانی برای انتشار مطالب بی‌ربط نبوده، بلکه فضایی برای تبادل ایده‌های اصیل است.",
    id: 12,
    image: "https://picsum.photos/200/200?random=12",
    tags: ["برچسب۲۳", "برچسب۲۴"],
    date: "۱۴۰۳-۰۷-۱۴",
  },
  {
    title: "آیتم ۱۳",
    description:
      "طراحی ریسپانسیو امروزه یک الزام است، نه یک گزینه. کاربران از دستگاه‌های متنوعی استفاده می‌کنند.",
    id: 13,
    image: "https://picsum.photos/200/200?random=13",
    tags: ["برچسب۲۵", "برچسب۲۶"],
    date: "۱۴۰۳-۰۸-۰۲",
  },
  {
    title: "آیتم ۱۴",
    description:
      "یک طراح خوب باید بداند که محتوا مانند یک رودخانه است؛ باید جریان مناسبی داشته باشد.",
    id: 14,
    image: "https://picsum.photos/200/200?random=14",
    tags: ["برچسب۲۷", "برچسب۲۸"],
    date: "۱۴۰۳-۰۸-۲۱",
  },
  {
    title: "آیتم ۱۵",
    description:
      "زمانی که فونت مناسب انتخاب شود، خوانایی متن چند برابر افزایش می‌یابد و تجربه کاربر بهبود می‌یابد.",
    id: 15,
    image: "https://picsum.photos/200/200?random=15",
    tags: ["برچسب۲۹", "برچسب۳۰"],
    date: "۱۴۰۳-۰۹-۱۰",
  },
  {
    title: "آیتم ۱۶",
    description:
      "رنگ‌ها باید با توجه به فرهنگ و روانشناسی کاربر انتخاب شوند، نه صرفاً بر اساس سلیقه شخصی.",
    id: 16,
    image: "https://picsum.photos/200/200?random=16",
    tags: ["برچسب۳۱", "برچسب۳۲"],
    date: "۱۴۰۳-۱۰-۰۵",
  },
  {
    title: "آیتم ۱۷",
    description:
      "هوش مصنوعی امروزه می‌تواند در تولید محتوا، طراحی و حتی کدنویسی کمک شایانی کند.",
    id: 17,
    image: "https://picsum.photos/200/200?random=17",
    tags: ["برچسب۳۳", "برچسب۳۴"],
    date: "۱۴۰۳-۱۰-۲۹",
  },
  {
    title: "آیتم ۱۸",
    description:
      "داده‌ها گنجینه‌ای هستند که باید با ابزارهای درست کشف و تفسیر شوند.",
    id: 18,
    image: "https://picsum.photos/200/200?random=18",
    tags: ["برچسب۳۵", "برچسب۳۶"],
    date: "۱۴۰۳-۱۱-۱۸",
  },
  {
    title: "آیتم ۱۹",
    description:
      "کاربران به دنبال سادگی و شفافیت هستند؛ پیچیدگی بی‌مورد آن‌ها را از صفحه دور می‌کند.",
    id: 19,
    image: "https://picsum.photos/200/200?random=19",
    tags: ["برچسب۳۷", "برچسب۳۸"],
    date: "۱۴۰۴-۰۱-۰۷",
  },
  {
    title: "آیتم ۲۰",
    description:
      "در پایان، هدف هر طراحی باید ایجاد ارزش برای کاربر باشد، نه فقط زیبایی ظاهری.",
    id: 20,
    image: "https://picsum.photos/200/200?random=20",
    tags: ["برچسب۳۹", "برچسب۴۰"],
    date: "۱۴۰۴-۰۲-۲۰",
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
  },
  {
    title: "آیتم ۲۲",
    description:
      "حفاظت از محیط زیست مسئولیت همگی ماست و باید در زندگی روزمره خود به آن توجه کنیم.",
    id: 22,
    image: "https://picsum.photos/200/200?random=22",
    tags: ["برچسب۴۳", "برچسب۴۴"],
    date: "۱۴۰۴-۰۳-۱۵",
  },
  {
    title: "آیتم ۲۳",
    description:
      "آشپزی هنری است که با ترکیب مواد اولیه مختلف، طعم‌های جدیدی خلق می‌کند.",
    id: 23,
    image: "https://picsum.photos/200/200?random=23",
    tags: ["برچسب۴۵", "برچسب۴۶"],
    date: "۱۴۰۴-۰۳-۲۵",
  },
  {
    title: "آیتم ۲۴",
    description:
      "هنر تجلی احساسات و افکار انسان است که از طریق رسانه‌های مختلف به نمایش گذاشته می‌شود.",
    id: 24,
    image: "https://picsum.photos/200/200?random=24",
    tags: ["برچسب۴۷", "برچسب۴۸"],
    date: "۱۴۰۴-۰۴-۰۵",
  },
  {
    title: "آیتم ۲۵",
    description:
      "هوش مصنوعی در حال تغییر دنیای ماست و تأثیر آن بر تمام جنبه‌های زندگی روزمره مشهود است.",
    id: 25,
    image: "https://picsum.photos/200/200?random=25",
    tags: ["برچسب۴۹", "برچسب۵۰"],
    date: "۱۴۰۴-۰۴-۱۵",
  },
  {
    title: "آیتم ۲۶",
    description:
      "کوهستان‌ها و جنگل‌ها مکان‌های مقدسی هستند که باید از آن‌ها محافظت کنیم.",
    id: 26,
    image: "https://picsum.photos/200/200?random=26",
    tags: ["برچسب۵۱", "برچسب۵۲"],
    date: "۱۴۰۴-۰۴-۲۵",
  },
  {
    title: "آیتم ۲۷",
    description:
      "غذاهای سنتی هر فرهنگی بخشی از میراث فرهنگی آن جامعه محسوب می‌شوند.",
    id: 27,
    image: "https://picsum.photos/200/200?random=27",
    tags: ["برچسب۵۳", "برچسب۵۴"],
    date: "۱۴۰۴-۰۵-۰۵",
  },
  {
    title: "آیتم ۲۸",
    description:
      "موسیقی زبان جهانی احساسات است که مرزهای زبانی و فرهنگی را در می‌نوردد.",
    id: 28,
    image: "https://picsum.photos/200/200?random=28",
    tags: ["برچسب۵۵", "برچسب۵۶"],
    date: "۱۴۰۴-۰۵-۱۵",
  },
  {
    title: "آیتم ۲۹",
    description:
      "امنیت سایبری یکی از مهم‌ترین چالش‌های دنیای دیجیتال امروز است.",
    id: 29,
    image: "https://picsum.photos/200/200?random=29",
    tags: ["برچسب۵۷", "برچسب۵۸"],
    date: "۱۴۰۴-۰۵-۲۵",
  },
  {
    title: "آیتم ۳۰",
    description:
      "اقیانوس‌ها بزرگ‌ترین اکوسیستم کره زمین هستند و نقش حیاتی در تنظیم آب و هوا دارند.",
    id: 30,
    image: "https://picsum.photos/200/200?random=30",
    tags: ["برچسب۵۹", "برچسب۶۰"],
    date: "۱۴۰۴-۰۶-۰۵",
  },
  {
    title: "آیتم ۳۱",
    description:
      "آشپزی با مواد ارگانیک و تازه هم برای سلامتی بهتر است و هم طعم غذایی را بهبود می‌بخشد.",
    id: 31,
    image: "https://picsum.photos/200/200?random=31",
    tags: ["برچسب۶۱", "برچسب۶۲"],
    date: "۱۴۰۴-۰۶-۱۵",
  },
  {
    title: "آیتم ۳۲",
    description:
      "عکاسی هنر ثبت لحظه‌های زیبا و انتقال احساسات از طریق تصاویر است.",
    id: 32,
    image: "https://picsum.photos/200/200?random=32",
    tags: ["برچسب۶۳", "برچسب۶۴"],
    date: "۱۴۰۴-۰۶-۲۵",
  },
  {
    title: "آیتم ۳۳",
    description:
      "بلاکچین فناوری نوظاهوری است که پتانسیل تغییر بسیاری از صنایع را دارد.",
    id: 33,
    image: "https://picsum.photos/200/200?random=33",
    tags: ["برچسب۶۵", "برچسب۶۶"],
    date: "۱۴۰۴-۰۷-۰۵",
  },
  {
    title: "آیتم ۳۴",
    description:
      "حیات وحش بخش مهمی از تنوع زیستی کره زمین است و باید از آن محافظت شود.",
    id: 34,
    image: "https://picsum.photos/200/200?random=34",
    tags: ["برچسب۶۷", "برچسب۶۸"],
    date: "۱۴۰۴-۰۷-۱۵",
  },
  {
    title: "آیتم ۳۵",
    description:
      "نوشیدن آب کافی و مصرف میوه‌ها و سبزیجات تازه پایه‌های یک رژیم غذایی سالم هستند.",
    id: 35,
    image: "https://picsum.photos/200/200?random=35",
    tags: ["برچسب۶۹", "برچسب۷۰"],
    date: "۱۴۰۴-۰۷-۲۵",
  },
  {
    title: "آیتم ۳۶",
    description:
      "ادبیات آینه‌ای است که فرهنگ، تاریخ و ارزش‌های یک جامعه را منعکس می‌کند.",
    id: 36,
    image: "https://picsum.photos/200/200?random=36",
    tags: ["برچسب۷۱", "برچسب۷۲"],
    date: "۱۴۰۴-۰۸-۰۵",
  },
  {
    title: "آیتم ۳۷",
    description:
      "اینترنت اشیاء در حال ایجاد ارتباطی هوشمند بین دستگاه‌ها و اشیاء اطراف ماست.",
    id: 37,
    image: "https://picsum.photos/200/200?random=37",
    tags: ["برچسب۷۳", "برچسب۷۴"],
    date: "۱۴۰۴-۰۸-۱۵",
  },
  {
    title: "آیتم ۳۸",
    description:
      "منابع طبیعی محدود هستند و استفاده پایدار از آن‌ها برای نسل‌های آینده ضروری است.",
    id: 38,
    image: "https://picsum.photos/200/200?random=38",
    tags: ["برچسب۷۵", "برچسب۷۶"],
    date: "۱۴۰۴-۰۸-۲۵",
  },
  {
    title: "آیتم ۳۹",
    description:
      "ادویه‌ها جادوی آشپزی هستند که می‌توانند یک غذای ساده را به یک تجربه به یاد ماندنی تبدیل کنند.",
    id: 39,
    image: "https://picsum.photos/200/200?random=39",
    tags: ["برچسب۷۷", "برچسب۷۸"],
    date: "۱۴۰۴-۰۹-۰۵",
  },
  {
    title: "آیتم ۴۰",
    description:
      "معماری ترکیبی از هنر و علم است که فضاهی را برای زندگی و کار انسان‌ها خلق می‌کند.",
    id: 40,
    image: "https://picsum.photos/200/200?random=40",
    tags: ["برچسب۷۹", "برچسب۸۰"],
    date: "۱۴۰۴-۰۹-۱۵",
  },
]);

// Toggle show more/less
const toggleShowMore = () => {
  expanded.value = !expanded.value;
};

// Check if an item should be visible
const isItemVisible = (index) => {
  return expanded.value || index < 16; // Show 4 rows of 4 items each = 16 items
};

// Calculate height after component is mounted
onMounted(() => {
  // Each card is h-96 (24rem) which is 384px
  // Add gap-3 (0.75rem) which is 12px
  // For 4 rows of 4 items each: (384px + 12px * 3) * 4 = 1680px
  collapsedHeight.value = 1680;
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
