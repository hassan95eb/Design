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
    category: "طراحی",
  },
  {
    title: "آیتم ۲",
    description:
      "چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است.",
    id: 2,
    image: "https://picsum.photos/200/200?random=2",
    tags: ["برچسب۳", "برچسب۴"],
    date: "۱۴۰۲-۱۱-۱۲",
    category: "توسعه",
  },
  {
    title: "آیتم ۳",
    description:
      "برای شرایط فعلی تکنولوژی مورد نیاز و کاربردهای متنوع با هدف بهبود ابزارهای کاربردی می باشد.",
    id: 3,
    image: "https://picsum.photos/200/200?random=3",
    tags: ["برچسب۵", "برچسب۶"],
    date: "۱۴۰۲-۱۲-۱۰",
    category: "تکنولوژی",
  },
  {
    title: "آیتم ۴",
    description:
      "کتابهای زیادی در شصت و سه درصد گذشته، حال و آینده شناخت فراوان جامعه و متخصصان را می طلبد.",
    id: 4,
    image: "https://picsum.photos/200/200?random=4",
    tags: ["برچسب۷", "برچسب۸"],
    date: "۱۴۰۳-۰۱-۱۲",
    category: "طراحی",
  },
  {
    title: "آیتم ۵",
    description:
      "تا با نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان خلاقی و فرهنگ پیشرو در زبان فارسی ایجاد کرد.",
    id: 5,
    image: "https://picsum.photos/200/200?random=5",
    tags: ["برچسب۹", "برچسب۱۰"],
    date: "۱۴۰۳-۰۲-۱۱",
    category: "آموزش",
  },
  {
    title: "آیتم ۶",
    description:
      "در این صورت می توان امید داشت که تمام و دشواری موجود در ارائه راهکارها و شرایط سخت تایپ به پایان رسد.",
    id: 6,
    image: "https://picsum.photos/200/200?random=6",
    tags: ["برچسب۱۱", "برچسب۱۲"],
    date: "۱۴۰۳-۰۳-۱۲",
    category: "توسعه",
  },
  {
    title: "آیتم ۷",
    description:
      "طراحی گرافیک از این متن به عنوان عنصری از ترکیب بندی برای پر کردن صفحه و ارایه اولیه شکل ظاهری محتوا استفاده می نماید.",
    id: 7,
    image: "https://picsum.photos/200/200?random=7",
    tags: ["برچسب۱۳", "برچسب۱۴"],
    date: "۱۴۰۳-۰۴-۰۵",
    category: "طراحی",
  },
  {
    title: "آیتم ۸",
    description:
      "این متن به نظر می رسد تا حدی نامفهوم، ولی این امر ناشی از این است که سر و ته آن درست در جای خود قرار گرفته است.",
    id: 8,
    image: "https://picsum.photos/200/200?random=8",
    tags: ["برچسب۱۵", "برچسب۱۶"],
    date: "۱۴۰۳-۰۴-۲۲",
    category: "تکنولوژی",
  },
  {
    title: "آیتم ۹",
    description:
      "همه اینها نشان می دهد که شاید طراحان گرافیک باید ابزارهای دیگری نیز فرا بگیرند.",
    id: 9,
    image: "https://picsum.photos/200/200?random=9",
    tags: ["برچسب۱۷", "برچسب۱۸"],
    date: "۱۴۰۳-۰۵-۱۰",
    category: "آموزش",
  },
  {
    title: "آیتم ۱۰",
    description:
      "در نسخه های جدید نرم افزارهای ساخت محتوا، پشتیبانی از این متن در سایر زبان ها مانند فارسی نیز اضافه شده است.",
    id: 10,
    image: "https://picsum.photos/200/200?random=10",
    tags: ["برچسب۱۹", "برچسب۲۰"],
    date: "۱۴۰۳-۰۶-۰۳",
    category: "توسعه",
  },
  {
    title: "آیتم ۱۱",
    description:
      "محتوای دیجیتال باید بر اساس نیاز کاربران و تجربه خواندن آنها طراحی شود، نه تنها بر اساس زیبایی ظاهری.",
    id: 11,
    image: "https://picsum.photos/200/200?random=11",
    tags: ["برچسب۲۱", "برچسب۲۲"],
    date: "۱۴۰۳-۰۶-۲۸",
    category: "طراحی",
  },
  {
    title: "آیتم ۱۲",
    description:
      "اینترنت همیشه مکانی برای انتشار مطالب بی‌ربط نبوده، بلکه فضایی برای تبادل ایده‌های اصیل است.",
    id: 12,
    image: "https://picsum.photos/200/200?random=12",
    tags: ["برچسب۲۳", "برچسب۲۴"],
    date: "۱۴۰۳-۰۷-۱۴",
    category: "تکنولوژی",
  },
  {
    title: "آیتم ۱۳",
    description:
      "طراحی ریسپانسیو امروزه یک الزام است، نه یک گزینه. کاربران از دستگاه‌های متنوعی استفاده می‌کنند.",
    id: 13,
    image: "https://picsum.photos/200/200?random=13",
    tags: ["برچسب۲۵", "برچسب۲۶"],
    date: "۱۴۰۳-۰۸-۰۲",
    category: "طراحی",
  },
  {
    title: "آیتم ۱۴",
    description:
      "یک طراح خوب باید بداند که محتوا مانند یک رودخانه است؛ باید جریان مناسبی داشته باشد.",
    id: 14,
    image: "https://picsum.photos/200/200?random=14",
    tags: ["برچسب۲۷", "برچسب۲۸"],
    date: "۱۴۰۳-۰۸-۲۱",
    category: "آموزش",
  },
  {
    title: "آیتم ۱۵",
    description:
      "زمانی که فونت مناسب انتخاب شود، خوانایی متن چند برابر افزایش می‌یابد و تجربه کاربر بهبود می‌یابد.",
    id: 15,
    image: "https://picsum.photos/200/200?random=15",
    tags: ["برچسب۲۹", "برچسب۳۰"],
    date: "۱۴۰۳-۰۹-۱۰",
    category: "طراحی",
  },
  {
    title: "آیتم ۱۶",
    description:
      "رنگ‌ها باید با توجه به فرهنگ و روانشناسی کاربر انتخاب شوند، نه صرفاً بر اساس سلیقه شخصی.",
    id: 16,
    image: "https://picsum.photos/200/200?random=16",
    tags: ["برچسب۳۱", "برچسب۳۲"],
    date: "۱۴۰۳-۱۰-۰۵",
    category: "توسعه",
  },
  {
    title: "آیتم ۱۷",
    description:
      "هوش مصنوعی امروزه می‌تواند در تولید محتوا، طراحی و حتی کدنویسی کمک شایانی کند.",
    id: 17,
    image: "https://picsum.photos/200/200?random=17",
    tags: ["برچسب۳۳", "برچسب۳۴"],
    date: "۱۴۰۳-۱۰-۲۹",
    category: "تکنولوژی",
  },
  {
    title: "آیتم ۱۸",
    description:
      "داده‌ها گنجینه‌ای هستند که باید با ابزارهای درست کشف و تفسیر شوند.",
    id: 18,
    image: "https://picsum.photos/200/200?random=18",
    tags: ["برچسب۳۵", "برچسب۳۶"],
    date: "۱۴۰۳-۱۱-۱۸",
    category: "آموزش",
  },
  {
    title: "آیتم ۱۹",
    description:
      "کاربران به دنبال سادگی و شفافیت هستند؛ پیچیدگی بی‌مورد آن‌ها را از صفحه دور می‌کند.",
    id: 19,
    image: "https://picsum.photos/200/200?random=19",
    tags: ["برچسب۳۷", "برچسب۳۸"],
    date: "۱۴۰۴-۰۱-۰۷",
    category: "طراحی",
  },
  {
    title: "آیتم ۲۰",
    description:
      "در پایان، هدف هر طراحی باید ایجاد ارزش برای کاربر باشد، نه فقط زیبایی ظاهری.",
    id: 20,
    image: "https://picsum.photos/200/200?random=20",
    tags: ["برچسب۳۹", "برچسب۴۰"],
    date: "۱۴۰۴-۰۲-۲۰",
    category: "توسعه",
  },
];

// Filter states
const searchQuery = ref("");
const selectedTags = ref([]);
const selectedCategory = ref("");
const sortBy = ref("newest");
const viewMode = ref("grid");

// Collapse states
const showCategories = ref(true);
const showTags = ref(false);

// Get all unique tags and categories
const allTags = computed(() => {
  const tags = new Set();
  items.forEach((item) => {
    item.tags.forEach((tag) => tags.add(tag));
  });
  return Array.from(tags);
});

const categories = ["همه", "طراحی", "توسعه", "تکنولوژی", "آموزش"];

// Toggle tag selection
const toggleTag = (tag) => {
  const index = selectedTags.value.indexOf(tag);
  if (index > -1) {
    selectedTags.value.splice(index, 1);
  } else {
    selectedTags.value.push(tag);
  }
};

// Clear all filters
const clearFilters = () => {
  searchQuery.value = "";
  selectedTags.value = [];
  selectedCategory.value = "";
  sortBy.value = "newest";
};

// Filtered and sorted items
const filteredItems = computed(() => {
  let result = items.filter((item) => {
    const matchesSearch =
      item.title.includes(searchQuery.value) ||
      item.description.includes(searchQuery.value);
    const matchesTags =
      selectedTags.value.length === 0 ||
      selectedTags.value.some((tag) => item.tags.includes(tag));
    const matchesCategory =
      !selectedCategory.value ||
      selectedCategory.value === "همه" ||
      item.category === selectedCategory.value;
    return matchesSearch && matchesTags && matchesCategory;
  });

  // Sort
  if (sortBy.value === "newest") {
    result.sort((a, b) => b.id - a.id);
  } else if (sortBy.value === "oldest") {
    result.sort((a, b) => a.id - b.id);
  } else if (sortBy.value === "title") {
    result.sort((a, b) => a.title.localeCompare(b.title));
  }

  return result;
});
</script>

<template>
  <div
    dir="rtl"
    class="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50"
  >
    <div class="max-w-7xl mx-auto px-4 py-8">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-4xl font-black text-gray-900 mb-2">
          مجموعه کامل محتوا
        </h1>
        <p class="text-lg text-gray-600">کاوش در میان بهترین محتواها</p>
      </div>

      <!-- Modern Filter Section -->
      <div
        class="bg-white rounded-3xl shadow-xl p-6 mb-8 border border-gray-100"
      >
        <!-- Search Bar with Icon -->
        <div class="relative mb-6">
          <svg
            class="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            ></path>
          </svg>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="جستجوی سریع در عنوان و توضیحات..."
            class="w-full pr-12 pl-4 py-4 bg-gray-50 border-2 border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition text-lg"
          />
        </div>

        <!-- Category Pills -->
        <div class="mb-6">
          <button
            @click="showCategories = !showCategories"
            class="w-full flex items-center justify-between text-sm font-bold text-gray-700 mb-3 hover:text-blue-600 transition-colors"
          >
            <div class="flex items-center gap-2">
              <svg
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                ></path>
              </svg>
              دسته‌بندی‌ها
              <span
                v-if="selectedCategory"
                class="text-xs bg-blue-600 text-white px-2 py-0.5 rounded-full"
                >1</span
              >
            </div>
            <svg
              :class="[
                'w-5 h-5 transition-transform',
                showCategories ? 'rotate-180' : '',
              ]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M19 9l-7 7-7-7"
              ></path>
            </svg>
          </button>
          <transition
            enter-active-class="transition-all duration-300 ease-out"
            enter-from-class="opacity-0 max-h-0"
            enter-to-class="opacity-100 max-h-96"
            leave-active-class="transition-all duration-300 ease-in"
            leave-from-class="opacity-100 max-h-96"
            leave-to-class="opacity-0 max-h-0"
          >
            <div
              v-show="showCategories"
              class="flex flex-wrap gap-2 overflow-hidden"
            >
              <button
                v-for="cat in categories"
                :key="cat"
                @click="selectedCategory = cat === 'همه' ? '' : cat"
                :class="[
                  'px-5 py-2.5 rounded-xl font-semibold transition-all transform hover:scale-105',
                  selectedCategory === cat ||
                  (cat === 'همه' && !selectedCategory)
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200',
                ]"
              >
                {{ cat }}
              </button>
            </div>
          </transition>
        </div>

        <!-- Tags Filter -->
        <div class="mb-6">
          <button
            @click="showTags = !showTags"
            class="w-full flex items-center justify-between text-sm font-bold text-gray-700 mb-3 hover:text-blue-600 transition-colors"
          >
            <div class="flex items-center gap-2">
              <svg
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14"
                ></path>
              </svg>
              برچسب‌ها
              <span
                v-if="selectedTags.length > 0"
                class="text-xs bg-purple-600 text-white px-2 py-0.5 rounded-full"
                >{{ selectedTags.length }}</span
              >
            </div>
            <svg
              :class="[
                'w-5 h-5 transition-transform',
                showTags ? 'rotate-180' : '',
              ]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M19 9l-7 7-7-7"
              ></path>
            </svg>
          </button>
          <transition
            enter-active-class="transition-all duration-300 ease-out"
            enter-from-class="opacity-0 max-h-0"
            enter-to-class="opacity-100 max-h-96"
            leave-active-class="transition-all duration-300 ease-in"
            leave-from-class="opacity-100 max-h-96"
            leave-to-class="opacity-0 max-h-0"
          >
            <div v-show="showTags" class="flex flex-wrap gap-2 overflow-hidden">
              <button
                v-for="tag in allTags"
                :key="tag"
                @click="toggleTag(tag)"
                :class="[
                  'px-4 py-2 rounded-full text-sm font-medium transition-all transform hover:scale-105',
                  selectedTags.includes(tag)
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md'
                    : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-purple-300',
                ]"
              >
                {{ tag }}
              </button>
            </div>
          </transition>
        </div>

        <!-- Sort and View Options -->
        <div
          class="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-gray-200"
        >
          <div class="flex items-center gap-3">
            <span class="text-sm font-bold text-gray-700">مرتب‌سازی:</span>
            <select
              v-model="sortBy"
              class="px-4 py-2 bg-gray-50 border-2 border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition font-medium"
            >
              <option value="newest">جدیدترین</option>
              <option value="oldest">قدیمی‌ترین</option>
              <option value="title">براساس عنوان</option>
            </select>
          </div>

          <div class="flex items-center gap-3">
            <button
              @click="viewMode = 'grid'"
              :class="[
                'p-2 rounded-lg transition',
                viewMode === 'grid'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200',
              ]"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M10 3H3v7h7V3zm11 0h-7v7h7V3zM10 14H3v7h7v-7zm11 0h-7v7h7v-7z"
                ></path>
              </svg>
            </button>
            <button
              @click="viewMode = 'list'"
              :class="[
                'p-2 rounded-lg transition',
                viewMode === 'list'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200',
              ]"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M4 6h16M4 12h16M4 18h16"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                ></path>
              </svg>
            </button>
          </div>
        </div>

        <!-- Filter Summary -->
        <div class="mt-4 flex items-center justify-between text-sm">
          <div class="flex items-center gap-2">
            <span class="font-bold text-gray-900">{{
              filteredItems.length
            }}</span>
            <span class="text-gray-600">نتیجه یافت شد از</span>
            <span class="font-bold text-gray-900">{{ items.length }}</span>
            <span class="text-gray-600">آیتم</span>
          </div>
          <button
            v-if="searchQuery || selectedTags.length > 0 || selectedCategory"
            @click="clearFilters"
            class="text-red-600 hover:text-red-700 font-bold flex items-center gap-1"
          >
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
                d="M6 18L18 6M6 6l12 12"
              ></path>
            </svg>
            پاک کردن فیلترها
          </button>
        </div>
      </div>

      <!-- Cards Grid/List -->
      <div
        v-if="filteredItems.length > 0"
        :class="[
          viewMode === 'grid'
            ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
            : 'space-y-4',
        ]"
      >
        <div
          v-for="item in filteredItems"
          :key="item.id"
          :class="[
            'group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100',
            viewMode === 'grid'
              ? 'transform hover:-translate-y-2'
              : 'flex gap-4',
          ]"
        >
          <!-- Image Section -->
          <div
            :class="[
              'relative overflow-hidden',
              viewMode === 'grid' ? 'h-48' : 'w-48 h-48 flex-shrink-0',
            ]"
          >
            <img
              :src="item.image"
              :alt="item.title"
              class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div
              class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
            >
              <div
                class="bg-white rounded-full p-3 transform scale-75 group-hover:scale-100 transition-transform duration-300"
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
              class="absolute top-3 right-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg"
            >
              #{{ item.id }}
            </div>
            <div
              class="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1.5 rounded-full text-xs font-bold"
            >
              {{ item.category }}
            </div>
          </div>

          <!-- Content Section -->
          <div class="p-5 flex-1">
            <h2
              class="text-lg font-bold text-gray-900 mb-2 line-clamp-1 group-hover:text-blue-600 transition-colors"
            >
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
                class="text-xs bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 px-3 py-1 rounded-full border border-blue-200 hover:bg-blue-100 transition-colors cursor-pointer"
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
                class="text-blue-600 hover:text-blue-700 text-sm font-bold flex items-center gap-1 group-hover:gap-2 transition-all"
              >
                <span>مشاهده بیشتر</span>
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
                    d="M15 19l-7-7 7-7"
                  ></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- No Results -->
      <div v-else class="bg-white rounded-3xl shadow-xl p-12 text-center">
        <div
          class="w-24 h-24 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <svg
            class="w-12 h-12 text-blue-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            ></path>
          </svg>
        </div>
        <h3 class="text-2xl font-bold text-gray-900 mb-3">
          نتیجه‌ای یافت نشد!
        </h3>
        <p class="text-gray-600 mb-6">
          متأسفانه با فیلترهای انتخابی شما هیچ آیتمی پیدا نشد.
        </p>
        <button
          @click="clearFilters"
          class="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-bold hover:shadow-lg transition-all transform hover:scale-105"
        >
          پاک کردن تمام فیلترها
        </button>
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
