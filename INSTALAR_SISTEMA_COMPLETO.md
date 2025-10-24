# 🚀 INSTALACIÓN DEL SISTEMA COMPLETO

## ⚠️ **PROBLEMA IDENTIFICADO**
Necesitas instalar Ruby y Rails para que el backend funcione.

## 🛠 **PASOS PARA INSTALAR EL SISTEMA COMPLETO**

### **1. INSTALAR RUBY Y RAILS**

#### **Opción A: RubyInstaller (Recomendado para Windows)**
1. Descargar Ruby desde: https://rubyinstaller.org/
2. Instalar Ruby 3.0+ con DevKit
3. Abrir nueva terminal como administrador
4. Ejecutar:
```bash
gem install rails
gem install bundler
```

#### **Opción B: Usar Chocolatey**
```bash
choco install ruby
gem install rails
gem install bundler
```

### **2. INSTALAR POSTGRESQL**
1. Descargar desde: https://www.postgresql.org/download/windows/
2. Instalar PostgreSQL 14+
3. Crear usuario y base de datos

### **3. INSTALAR REDIS**
1. Descargar desde: https://redis.io/download
2. O usar: `choco install redis`

### **4. EJECUTAR EL BACKEND**
```bash
cd backend
bundle install
rails db:create
rails db:migrate
rails db:seed
rails server
```

### **5. EJECUTAR EL FRONTEND**
```bash
cd frontend
npm install
npm run dev
```

## 🎯 **STACK CORRECTO (NO CAMBIAR)**

- ✅ **Frontend:** React 18 + TypeScript + Apollo Client + Vite
- ✅ **Backend:** Ruby on Rails 7.1 + GraphQL Ruby + PostgreSQL
- ✅ **Background Jobs:** Sidekiq + Redis
- ✅ **Caching:** Redis (fragment, low-level, query caching)
- ✅ **Feature Flags:** Flipper gem
- ✅ **Testing:** RSpec (backend), Jest + React Testing Library (frontend)

## 🚨 **ESTADO ACTUAL**

- ❌ Ruby no está instalado
- ❌ Rails no está disponible
- ❌ PostgreSQL no está configurado
- ❌ Redis no está instalado
- ✅ Frontend React está listo
- ✅ Backend Rails está configurado (pero no se puede ejecutar)

## 📋 **LO QUE NECESITAS INSTALAR**

1. **Ruby 3.0+** - https://rubyinstaller.org/
2. **Rails 7.1** - `gem install rails`
3. **PostgreSQL 14+** - https://www.postgresql.org/download/
4. **Redis** - https://redis.io/download
5. **Node.js 18+** - https://nodejs.org/ (ya tienes)

## 🎯 **OBJETIVO FINAL**

- ✅ Backend Rails funcionando en puerto 3000
- ✅ Frontend React funcionando en puerto 5173
- ✅ GraphQL endpoint: http://localhost:3000/graphql
- ✅ Base de datos PostgreSQL con datos reales
- ✅ Autenticación JWT funcionando
- ✅ Todas las funcionalidades operativas

## 🚀 **DESPUÉS DE INSTALAR TODO**

### **Backend (Rails + GraphQL)**
```bash
cd backend
bundle install
rails db:create
rails db:migrate
rails db:seed
rails server
```

### **Frontend (React + Apollo)**
```bash
cd frontend
npm install
npm run dev
```

### **Probar el Sistema**
- Backend: http://localhost:3000/graphql
- Frontend: http://localhost:5173
- Login: admin@tradecore.com / password123

## 📞 **PRÓXIMOS PASOS**

1. **Instalar Ruby y Rails** (requisito obligatorio)
2. **Instalar PostgreSQL y Redis**
3. **Ejecutar el backend** con `rails server`
4. **Ejecutar el frontend** con `npm run dev`
5. **Probar todas las funcionalidades**

¿Quieres que te ayude con la instalación paso a paso, o prefieres que creemos una versión Docker que funcione sin instalaciones?
