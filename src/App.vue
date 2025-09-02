<script setup>
</script>

<template>
  <div class="app-container">
    <nav>
      <router-link to="/users" class="link">Пользователи</router-link>
      <router-link to="/todos" class="link">Задачи</router-link>
      <router-link to="/calc" class="link">Калькулятор</router-link>

    </nav>


    <transition name="fade-slide" mode="out-in">
      <router-view />
    </transition>
  </div>
</template>

<style scoped>
:root {
  --bg-main: #FCFCFC;
  --bg-nav: #F8F9FA;
  --text-main: #2D3135;
  --accent: #5D8BF4;
  --accent-hover: #4A75D1;
  --accent-active: #3A5EA5;
  --accent-visited: #9D7CBF;
}


.app-container {
  min-height: 100vh;
  background: var(--bg-main);
  font-family: "Inter", sans-serif;
  color: var(--text-main);
  display: flex;
  flex-direction: column;
}


nav {
  font-weight: 600;
  font-size: 20px;
  padding: 16px 24px;
  text-align: center;
  background: var(--bg-nav);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}


nav a {
  text-decoration: none;
  padding: 8px 14px;
  margin: 0 6px;
  border-radius: 12px;
  position: relative;
  transition: color 0.25s ease;
  color: var(--accent);
}


nav a::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: 4px;
  transform: translateX(-50%);
  width: 0%;
  height: 2px;
  background: var(--accent);
  transition: width 0.25s ease;
  border-radius: 2px;
}

nav a:hover::after {
  width: 60%;
}

nav a:hover {
  color: var(--accent-hover);
}


nav a.router-link-exact-active {
  color: var(--accent-active);
  font-weight: 700;
}

nav a.router-link-exact-active::after {
  width: 60%;
  background: var(--accent-active);
}


@media (max-width: 600px) {
  nav {
    font-size: 16px;
    padding: 12px;
  }

  nav a {
    padding: 6px 10px;
    margin: 0 4px;
  }
}


.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.35s ease;
}

.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.fade-slide-enter-to {
  opacity: 1;
  transform: translateY(0);
}

.fade-slide-leave-from {
  opacity: 1;
  transform: translateY(0);
}

.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
