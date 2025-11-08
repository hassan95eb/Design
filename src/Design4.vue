<script setup>
import { ref, computed } from "vue";

const items = [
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
];

// Filter states
const searchQuery = ref("");
const selectedTag = ref("");

// Get all unique tags
const allTags = computed(() => {
  const tags = new Set();
  items.forEach((item) => {
    item.tags.forEach((tag) => tags.add(tag));
  });
  return ["همه", ...Array.from(tags)];
});

// Filtered items
const filteredItems = computed(() => {
  return items.filter((item) => {
    const matchesSearch =
      item.title.includes(searchQuery.value) ||
      item.description.includes(searchQuery.value);
    const matchesTag =
      !selectedTag.value ||
      selectedTag.value === "همه" ||
      item.tags.includes(selectedTag.value);
    return matchesSearch && matchesTag;
  });
});
</script>

<template>
  <div dir="rtl" class="min-h-screen bg-gray-50 px-4 py-8">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-2">بخش ۱</h1>
        <p class="text-gray-600">مجموعه آیتم‌های متنوع</p>
      </div>

      <!-- Filters Section -->
      <div class="bg-white rounded-lg shadow-sm p-6 mb-8">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <!-- Search Input -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2"
              >جستجو</label
            >
            <input
              v-model="searchQuery"
              type="text"
              placeholder="جستجو در عنوان یا توضیحات..."
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            />
          </div>

          <!-- Tag Filter -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2"
              >فیلتر بر اساس برچسب</label
            >
            <select
              v-model="selectedTag"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            >
              <option
                v-for="tag in allTags"
                :key="tag"
                :value="tag === 'همه' ? '' : tag"
              >
                {{ tag }}
              </option>
            </select>
          </div>
        </div>

        <!-- Results Count -->
        <div class="mt-4 text-sm text-gray-600">
          نمایش {{ filteredItems.length }} از {{ items.length }} آیتم
        </div>
      </div>

      <!-- Cards Grid -->
      <div
        v-if="filteredItems.length > 0"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        <div
          v-for="item in filteredItems"
          :key="item.id"
          class="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-200"
        >
          <!-- Image Section -->
          <div class="relative overflow-hidden h-48">
            <img
              :src="item.image"
              :alt="item.title"
              class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div
              class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
            >
              <div
                class="bg-white rounded-full p-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M7.05025 1.53553C8.03344 0.552348 9.36692 0 10.7574 0C13.6528 0 16 2.34721 16 5.24264C16 6.63308 15.4477 7.96656 14.4645 8.94975L12.4142 11L11 9.58579L13.0503 7.53553C13.6584 6.92742 14 6.10264 14 5.24264C14 3.45178 12.5482 2 10.7574 2C9.89736 2 9.07258 2.34163 8.46447 2.94975L6.41421 5L5 3.58579L7.05025 1.53553Z"
                    fill="#1f2937"
                  />
                  <path
                    d="M7.53553 13.0503L9.58579 11L11 12.4142L8.94975 14.4645C7.96656 15.4477 6.63308 16 5.24264 16C2.34721 16 0 13.6528 0 10.7574C0 9.36693 0.552347 8.03344 1.53553 7.05025L3.58579 5L5 6.41421L2.94975 8.46447C2.34163 9.07258 2 9.89736 2 10.7574C2 12.5482 3.45178 14 5.24264 14C6.10264 14 6.92742 13.6584 7.53553 13.0503Z"
                    fill="#1f2937"
                  />
                  <path
                    d="M5.70711 11.7071L11.7071 5.70711L10.2929 4.29289L4.29289 10.2929L5.70711 11.7071Z"
                    fill="#1f2937"
                  />
                </svg>
              </div>
            </div>
            <div
              class="absolute top-3 right-3 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-semibold"
            >
              #{{ item.id }}
            </div>
          </div>

          <!-- Content Section -->
          <div class="p-5">
            <h2 class="text-lg font-bold text-gray-900 mb-2 line-clamp-1">
              {{ item.title }}
            </h2>
            <p class="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
              {{ item.description }}
            </p>

            <!-- Tags -->
            <div class="flex flex-wrap gap-2 mb-4">
              <span
                v-for="tag in item.tags"
                :key="tag"
                class="text-xs bg-blue-50 text-blue-700 px-3 py-1 rounded-full hover:bg-blue-100 transition-colors cursor-pointer"
              >
                {{ tag }}
              </span>
            </div>

            <!-- Footer -->
            <div
              class="flex items-center justify-between pt-4 border-t border-gray-100"
            >
              <span class="text-xs text-gray-500 flex items-center gap-1">
                <svg
                  class="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  ></path>
                </svg>
                {{ item.date }}
              </span>
              <button
                class="text-blue-600 hover:text-blue-700 text-sm font-medium"
              >
                بیشتر ←
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- No Results -->
      <div v-else class="text-center py-12">
        <svg
          class="mx-auto h-12 w-12 text-gray-400 mb-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          ></path>
        </svg>
        <h3 class="text-lg font-medium text-gray-900 mb-2">
          نتیجه‌ای یافت نشد
        </h3>
        <p class="text-gray-600">لطفاً فیلترهای دیگری را امتحان کنید</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
