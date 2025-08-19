<template>
  <nav class="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border border-gray-200">
    <div class="min-w-512px max-w-1200px px-6 md:px-4 mx-auto h-16 flex items-center justify-between">
      <RouterLink to="/" class="h-8 bg-primary rounded-lg flex items-center justify-center gap-1 pr-2">
        <div class="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
          <i-lucide-search class="w-5 h-5 text-primary-foreground" />
        </div>
        <div>
          <h1 class="text-xl font-bold">PanSou</h1>
        </div>
      </RouterLink>

      <nav class="flex items-center gap-2 bg-primary">
        <RouterLink to="/status" class="
        flex items-center gap-2 px-4 py-2 bg-transparent text-muted-foreground border border-border rounded-md text-sm font-medium cursor-pointer transition-all duration-200
        hover:bg-violet-500 hover:text-white
        sm:px-3 sm:py-1.5 sm:text-[0.8rem]
        "> <i-lucide-trending-up class="text-sm md:text-base" />状态
        </RouterLink>
        <RouterLink to="/docs" class="
        flex items-center gap-2 px-4 py-2 bg-transparent text-muted-foreground border border-border rounded-md text-sm font-medium cursor-pointer transition-all duration-200
        hover:bg-violet-500 hover:text-white
        sm:px-3 sm:py-1.5 sm:text-[0.8rem]
        "> <i-lucide-book-open-text class="text-sm md:text-base" /> API文档
        </RouterLink>
      </nav>
    </div>
  </nav>
  <RouterView/>
</template>
