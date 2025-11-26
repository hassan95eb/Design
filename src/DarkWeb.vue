<template>
  <div class="p-4 text-center">
    <h1>صفحه دارک وب</h1>
  </div>
  <div
    class="grid grid-cols-12 md:grid-cols-6 lg:grid-cols-3 gap-3 px-2"
    dir="rtl"
  >
    <div v-for="item in items" :key="item.id">
      <div
        class="bg-[#2D2D2D] grid grid-cols-12 rounded-lg shadow-lg gap-4 transition-transform duration-300 relative group"
      >
        <div
          class="absolute inset-0 flex flex-col items-center justify-center space-x-4 bg-[#000000b0] bg-opacity-50 opacity-0 group-hover:opacity-700 transition-opacity duration-300 rounded-lg z-100"
        >
          <h2 class="text-center text-gray-100">{{ item.title }}</h2>
          <!--icons action-->
          <div class="flex justify-center items-center mt-5">
            <a
              href="#"
              class="text-white text-3xl hover:text-cyan-400 transition-colors duration-200 ml-3"
              title="مشاهده"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 512 512"
              >
                <path
                  fill="#fff"
                  d="M0 226v32c128 192 384 192 512 0v-32C384 34 128 34 0 226zm256 144c-70.7 0-128-57.3-128-128s57.3-128 128-128s128 57.3 128 128s-57.3 128-128 128zm0-200c0-8.3 1.7-16.1 4.3-23.6c-1.5-.1-2.8-.4-4.3-.4c-53 0-96 43-96 96s43 96 96 96s96-43 96-96c0-1.5-.4-2.8-.4-4.3c-7.4 2.6-15.3 4.3-23.6 4.3c-39.8 0-72-32.2-72-72z"
                />
              </svg>
            </a>
            <a
              href="#"
              class="text-white text-3xl hover:text-cyan-400 transition-colors duration-200 ml-3"
              title="ویرایش"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 17 16"
              >
                <path
                  fill="#fff"
                  fill-rule="evenodd"
                  d="M16.479 2.536L14.474.546c-.539-.537-1.383-.565-1.884-.064L3.47 9.616s-2.312 5.32-2.469 5.75c-.125.34.306.771.604.625c.48-.237 5.74-2.52 5.74-2.52l9.142-9.172c.502-.502.531-1.226-.008-1.763zM2.312 13.906l1.721-3.627l-.018.706l.998-.014l9.524-9.442l1.259 1.236l-9.184 8.965l-.227.752l.486.486l-3.811 1.656l-.748-.718z"
                />
              </svg>
            </a>
            <a
              href="#"
              class="text-white text-3xl hover:text-cyan-400 transition-colors duration-200 ml-3"
              title="حذف"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 16 16"
              >
                <path
                  fill="#fff"
                  fill-rule="evenodd"
                  d="m1.982 5.073l1.025 10.266c0 .366.307.661.684.661h7.58a.673.673 0 0 0 .684-.661L12.98 5.073H1.982zm6.051 8.995H6.961V6.989h1.072v7.079zm2 0H8.961l1-7.079h1.072l-1 7.079zm-4 0H4.961l-1-7.079h1.072l1 7.079zm7.042-11.963H9.937V.709C9.937.317 9.481 0 9.081 0H5.986c-.4 0-.955.225-.955.615v1.396l-3.145.094a.717.717 0 0 0-.727.708v1.155H13.8V2.813a.715.715 0 0 0-.725-.708zM5.947 1.44c0-.312.351-.565.783-.565h1.564c.432 0 .782.254.782.565v.665h-3.13V1.44h.001z"
                />
              </svg>
            </a>
          </div>
        </div>
        <div class="col-span-5 h-full bg-[#1B1B1B] rounded-r-lg">
          <img
            :src="item.image"
            :alt="item.title"
            class="w-full h-full object-cover rounded-lg p-4"
          />
        </div>
        <div class="col-span-7">
          <h3 class="text-gray-100 font-bold text-lg p-2">{{ item.title }}</h3>
          <p class="text-gray-300 text-sm p-2">{{ item.description }}</p>
          <div class="flex flex-wrap gap-2 p-2">
            <span
              v-for="tag in item.tags"
              :key="tag"
              class="bg-gray-700 text-gray-200 text-xs px-2 py-1 rounded-full"
            >
              {{ tag }}
            </span>
          </div>
          <p class="text-gray-400 text-xs p-2">تاریخ: {{ item.date }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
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
</script>
