# สรุปนำเสนอโปรเจกต์ Nida — สไลด์ภาษาอังกฤษ (Slide: EN / Script: TH)
### (11 สไลด์ครบสมบูรณ์ ~ 7.5 - 8 นาที | สไลด์เขียนอังกฤษ + สคริปต์พูดภาษาไทยเป็นธรรมชาติ)

เอกสารนี้จัดทำขึ้นสำหรับ:
1. **ข้อความบนสไลด์**: เขียนเป็น **ภาษาอังกฤษทั้งหมด (Professional & Concise)**
2. **รูปภาพบนสไลด์**: กำหนด **รูป/ไดอะแกรมที่ชัดเจนต่อแต่ละสไลด์**
3. **บทพูดนำเสนอ (Speaker Notes)**: เป็น **ภาษาพูดภาษาไทยแบบธรรมชาติ ลื่นไหล สุภาพ มั่นใจ** ซ้อมพูดตามได้ทันที

---

## 📋 Slide Overview (Summary Table)

| Slide | Topic (On Slide) | Visual on Slide | Duration |
| :---: | :--- | :--- | :---: |
| **00** | **Project Overview** | Split Mockup (Storefront + Back-Office Admin) | ~35s |
| **01** | **System Architecture & Stack** | 1 Diagram: 3-Tier Architecture (Client $\rightarrow$ API $\rightarrow$ Data) | ~45s |
| **02** | **Frontend Engineering (Next.js)** | 1 Image: Product Detail Page with RSC (Green) vs Client (Blue) | ~40s |
| **03** | **Concurrency & Stock Locking** | 1 Image: Carbon Code Card (`updateMany` Atomic Update) | ~50s ⭐ |
| **04** | **Order Lifecycle & BullMQ Queue** | 1 Diagram: Delayed Restock Queue & Price Verification Flow | ~50s ⭐ |
| **05** | **Payment Gateway & Webhook Security** | 1 Diagram: Omise PromptPay, Webhook & Refund Flow (Vertical TD) | ~45s ⭐ |
| **06** | **Hybrid Auth (JWT + Redis)** | 1 Diagram: Dual-Token Flow (JWT Fast Path + Redis Revocation) | ~40s |
| **07** | **Testing & Code Quality** | 1 Image: Terminal Screenshot of Vitest 100% Pass | ~40s |
| **08** | **Work Experience (Digio Intern)** | 3-Card Grid + Digio Team Photo & DigiPay Mockup | ~45s 💼 |
| **09** | **What Exp. Brings** | 4-Card Grid Synthesis: Digio FinTech Internship + Nida Project | ~40s 🌟 |
| **10** | **Thank You & Q&A** | Minimalist Closing Layout + Contact & GitHub Links | ~15s 🤝 |

---

## 🖥️ Slide Content (Slide: English | Script: Thai)

---

### SLIDE 00: Project Overview

#### 🖼️ Image on Slide:
> **Split Mockup of Nida Application (Laptop + Mobile/Tablet)**:
> * **Left Side**: Laptop screen displaying the customer-facing **Storefront** (Clean fashion catalog, color/size chips, checkout).
> * **Right Side**: Tablet screen displaying the **Admin Dashboard** (SKU inventory table, order status tracking).
> * *(Header on Slide)*: `NIDA — Fashion E-Commerce Platform`

#### 📝 Slide Content (English):
* **Full-Stack Fashion Platform**: Unified commerce system connecting customer Storefront and Back-Office Admin
* **Integrated Storefront & Admin**: Next.js catalog with Omise payments (PromptPay/Card) paired with React SKU Matrix & Refunds
* **Backend & Automation (NestJS)**: High-concurrency stock protection and BullMQ worker for automated order lifecycle

#### 🗣️ คำอธิบายภาษาพูด (สคริปต์ซ้อมพูด ~ 35 วินาที):
> *"สวัสดีครับ วันนี้ผมขอแนะนำโปรเจกต์ **Nida** ครับ
> 
> ตัวนี้เป็นเว็บขายเสื้อผ้าแฟชั่นที่ผมพัฒนาขึ้นมา มีทั้งส่วนของหน้าร้านให้ลูกค้าเลือกซื้อของ และระบบแอดมินหลังบ้านสำหรับจัดการสต็อกกับคำสั่งซื้อครับ
> 
> * **ฝั่งหน้าร้าน**: ใช้ Next.js ลูกค้าสามารถเลือกดูสินค้า กรองตามสีกับไซส์ สลับภาษาไทย-อังกฤษ และจ่ายเงินผ่าน Omise ได้จริง ทั้งสแกน PromptPay QR Code หรือตัดบัตรเครดิต
> * **ฝั่งหลังบ้าน**: ใช้ React ทำระบบจัดการสต็อกตามตารางสีและไซส์ (SKU Matrix), ดูออเดอร์ และมีปุ่มกดทำเรื่อง Refund คืนเงินผ่าน Gateway ได้โดยตรง
> * **ฝั่งหลังบ้านและระบบอัตโนมัติ**: ใช้ NestJS มีการคุมสต็อกตอนสั่งซื้อเพื่อไม่ให้สต็อกติดลบ และมีคิวงานคอยยกเลิกออเดอร์ที่ลูกค้าไม่จ่ายเงินในเวลาที่กำหนด แล้วดึงสต็อกกลับมาคืนให้อัตโนมัติครับ
> 
> เดี๋ยวผมพาไปดูสถาปัตยกรรมและโค้ดในสไลด์ถัดไปเลยครับ"*

#### 📂 Code References (ไฟล์โค้ดอ้างอิงสำหรับศึกษาเชิงลึก):
* [apps/store/src/app/page.tsx](file:///Users/wiiznu/project/Nida_Project/apps/store/src/app/page.tsx) — หน้าแรก Storefront แค็ตตาล็อกแฟชั่น (Hero billboard, Trending, Bento)
* [apps/admin/src/App.tsx](file:///Users/wiiznu/project/Nida_Project/apps/admin/src/App.tsx) — ทางเข้าหลัก Admin Portal (Routing, Layout, Auth Guard)
* [apps/api/src/main.ts](file:///Users/wiiznu/project/Nida_Project/apps/api/src/main.ts) & [apps/admin-api/src/main.ts](file:///Users/wiiznu/project/Nida_Project/apps/admin-api/src/main.ts) — Bootstrap รันเซิร์ฟเวอร์ NestJS ทั้ง 2 ตัว

---

### SLIDE 01: System Architecture & Stack

#### 🖼️ Image on Slide:
> **Clean 3-Tier Architecture Diagram (Render via Mermaid)**:

```mermaid
flowchart TD
    subgraph CLIENT["Client Applications"]
        direction LR
        STORE["Storefront<br/><b>Next.js</b> (App Router / RSC)"]
        ADMIN["Admin Back-Office<br/><b>React</b> (Vite SPA)"]
    end

    subgraph API["Backend API Layer (NestJS)"]
        direction LR
        CUST_API["Customer API<br/><b>NestJS</b> (Catalog & Checkout)"]
        ADMIN_API["Admin API<br/><b>NestJS</b> (Inventory & Fulfillment)"]
    end

    subgraph DATA["Data & External Services"]
        direction LR
        POSTGRES[("PostgreSQL<br/><b>Prisma ORM</b>")]
        REDIS[("Redis<br/><b>Session & BullMQ</b>")]
        OMISE["Omise Gateway<br/><b>PromptPay, Card & Refund</b>"]
    end

    %% Client to API
    STORE -->|REST APIs| CUST_API
    ADMIN -->|REST / Admin Auth| ADMIN_API

    %% API to Database
    CUST_API -->|Read / Write Orders| POSTGRES
    ADMIN_API -->|Inventory & RBAC| POSTGRES

    %% API to Redis
    CUST_API <-->|Rate Limit & Queue| REDIS
    ADMIN_API <-->|Session Revocation| REDIS

    %% API to Omise Gateway (Both Customer & Admin)
    CUST_API <-->|Charges & Webhooks| OMISE
    ADMIN_API -->|Process Refunds| OMISE

    %% Styling
    classDef clientStyle fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#f8fafc
    classDef apiStyle fill:#1e1b4b,stroke:#818cf8,stroke-width:2px,color:#f8fafc
    classDef dataStyle fill:#064e3b,stroke:#34d399,stroke-width:2px,color:#f8fafc

    class STORE,ADMIN clientStyle
    class CUST_API,ADMIN_API apiStyle
    class POSTGRES,REDIS,OMISE dataStyle
```

*(Footer Note on Slide)*: Turborepo Monorepo sharing `@repo/types` (Interfaces) and `@repo/validators` (Zod) across all apps.

#### 📝 Slide Content (English):
* **Decoupled 3-Tier Architecture**: Separated Next.js storefront, React Vite admin, and dual NestJS backend APIs
* **Integrated Payments**: Omise gateway powering both customer checkout (PromptPay/Card) and direct admin refunds
* **Data & Queue Layer**: PostgreSQL with Prisma ORM for data integrity alongside Redis for sessions & BullMQ queues

#### 🗣️ คำอธิบายภาษาพูด (สคริปต์ซ้อมพูด ~ 45 วินาที):
> *"สไลด์แรกนี้เป็นภาพรวมสถาปัตยกรรมของ Nida ครับ
> 
> ถ้าดูตามแผนผัง เราจะแบ่งเป็น 3 ชั้นชัดเจนครับ:
> 1. **ชั้นหน้าบ้าน (Client)**: มี Storefront ของลูกค้าใช้ Next.js เน้นความเร็วและ SEO ส่วน Admin หลังบ้านเป็น React Vite SPA ที่คล่องตัวสูง
> 2. **ชั้นเซิร์ฟเวอร์ (API)**: เราใช้ NestJS 2 ตัวแยกกัน ตัวแรกดูแลลูกค้าและการสั่งซื้อ ส่วนตัวที่สองดูแลระบบหลังบ้าน สต็อกสินค้า และการอนุมัติคืนเงิน
> 3. **ชั้นข้อมูลและบริการภายนอก**: มี PostgreSQL สำหรับเก็บข้อมูลหลัก, Redis สำหรับแคชและคิวงาน และ **Omise Payment Gateway** ครับ โดยฝั่ง Customer API จะใช้ตัดเงินและรับ Webhook ส่วน Admin API ก็เชื่อมต่อกับ Omise เพื่อสั่งทำเรื่อง **Refund คืนเงิน** ให้ลูกค้าได้โดยตรงจากระบบหลังบ้านครับ"*

#### 📂 Code References (ไฟล์โค้ดอ้างอิงสำหรับศึกษาเชิงลึก):
* [turbo.json](file:///Users/wiiznu/project/Nida_Project/turbo.json) — คอนฟิก Monorepo Pipeline คุมการ build/test ข้ามแพ็กเกจ
* [packages/database/prisma/schema.prisma](file:///Users/wiiznu/project/Nida_Project/packages/database/prisma/schema.prisma) — Database Data Model (Order, InventoryItem, ProductVariant, Payment)
* [packages/types/src/index.ts](file:///Users/wiiznu/project/Nida_Project/packages/types/src/index.ts) — Central Interfaces & DTOs ที่แชร์ระหว่างหน้าบ้านและหลังบ้าน
* [packages/validators/src/index.ts](file:///Users/wiiznu/project/Nida_Project/packages/validators/src/index.ts) — Zod Validation Schemas สำหรับ Request Payload
* [apps/api/src/app.module.ts](file:///Users/wiiznu/project/Nida_Project/apps/api/src/app.module.ts) — Customer API Root Module
* [apps/admin-api/src/app.module.ts](file:///Users/wiiznu/project/Nida_Project/apps/admin-api/src/app.module.ts) — Admin API Root Module

---

### SLIDE 02: Frontend Engineering (Next.js & Server Components)

#### 🖼️ Image on Slide (1 รูปเดียว):
> **Single Image: Product Detail Page Mockup (`/product/[id]`) with 2 Color Overlays**:
> * **Green Box Overlay (Page Structure & Content)**: Labeled `Server Component (0 KB Client JS)`
> * **Blue Box Overlay (Size/Color Chips & Add to Bag)**: Labeled `Client Component ('use client')`
> 

#### 📝 Slide Content (English):
* **Server-First Architecture**: Product pages rendered as Server Components with 0 KB client-side JavaScript for static content
* **Selective Hydration**: Client components (`'use client'`) isolated strictly to interactive controls (size/color chips, cart drawer)
* **Performance & SEO**: Dynamic OpenGraph tags with `generateMetadata` and automatic WebP optimization via `next/image`

#### 🗣️ คำอธิบายภาษาพูด (สคริปต์ซ้อมพูด ~ 40 วินาที):
> *"ถัดมาฝั่ง Frontend หน้าร้านครับ จุดที่ผมให้ความสำคัญมากคือ **ความเร็วและ SEO**
> 
> ผมออกแบบเป็น **Server-First บน Next.js App Router** ครับ ถ้าสังเกตจากในรูป ส่วนที่เป็นกรอบสีเขียวทั้งหมดจะทำงานเป็น Server Component บนเซิร์ฟเวอร์เลย ดึงข้อมูลสินค้าและสร้างหน้าเว็บออกมาเป็น HTML สำเร็จรูป โดยไม่ต้องส่งโค้ด JavaScript ที่ไม่จำเป็นไปให้บราวเซอร์ของผู้ใช้โหลด
> 
> เราจะแยกเฉพาะส่วนที่เป็นกรอบสีฟ้า เช่น ปุ่มเลือกสี ไซส์ และปุ่มใส่ตะกร้า ออกมาเป็น Client Component เท่านั้น นอกจากนี้รูปสินค้าเราก็รันผ่าน `next/image` ทั้งหมด แปลงเป็น WebP อัตโนมัติ ช่วยลดขนาดไฟล์ภาพลงกว่า 60% และจองพื้นที่หน้าจอไว้ล่วงหน้า ทำให้เวลาเปิดหน้าเว็บ รูปโหลดขึ้นมาแล้วหน้าจอจะไม่กระตุกเลยครับ"*

#### 📂 Code References (ไฟล์โค้ดอ้างอิงสำหรับศึกษาเชิงลึก):
* [apps/store/src/app/product/[id]/page.tsx#L17-L53](file:///Users/wiiznu/project/Nida_Project/apps/store/src/app/product/%5Bid%5D/page.tsx#L17-L53) — ฟังก์ชัน `generateMetadata` ดึงข้อมูลสินค้ามาสร้าง OpenGraph Tags แบบไดนามิก
* [apps/store/src/app/product/[id]/page.tsx#L55-L63](file:///Users/wiiznu/project/Nida_Project/apps/store/src/app/product/%5Bid%5D/page.tsx#L55-L63) — Async Server Component ดึงข้อมูลสินค้าบนเซิร์ฟเวอร์ (0 KB Client JS)
* [apps/store/src/components/product/ProductDetailView.tsx#L1-L40](file:///Users/wiiznu/project/Nida_Project/apps/store/src/components/product/ProductDetailView.tsx#L1-L40) — Client Component Boundary (`'use client'`) ควบคุม State ปุ่มเลือกสี ไซส์
* [apps/store/src/components/product/ProductGallery.tsx](file:///Users/wiiznu/project/Nida_Project/apps/store/src/components/product/ProductGallery.tsx) — การใช้ `next/image` บีบอัดรูป WebP อัตโนมัติและป้องกัน Layout Shift (CLS)

---

### SLIDE 03: Concurrency Control & Zero Overselling (⭐ Key Highlight)

#### 🖼️ Image on Slide (1 รูปเดียว):
> **Single Visual: Carbon Code Card — Atomic Conditional Update**:
> *(ภาพโค้ดที่ครอบด้วยกรอบสวยงาม Carbon / Ray.so หรือแคปภาพโค้ดจาก VS Code ชัดๆ 1 รูป เน้นบรรทัด `gte`)*
> 
> ```typescript
> // apps/api/src/modules/orders/orders.service.ts
> const result = await tx.inventoryItem.updateMany({
>   where: { 
>     id: variantId, 
>     quantityAvailable: { gte: quantity } // 1. Validate & Lock
>   },
>   data: { 
>     quantityAvailable: { decrement: quantity } // 2. Atomic Decrement
>   },
> });
> 
> if (result.count === 0) {
>   throw new BadRequestException('Insufficient stock'); // 3. Instant Rollback
> }
> ```

#### 📝 Slide Content (English):
* **The Concurrency Risk**: High-traffic simultaneous checkouts cause race conditions and negative inventory (overselling)
* **Atomic Conditional Update**: Single database query combining stock verification and decrement (`where: quantityAvailable >= quantity`)
* **Guaranteed Invariant**: Atomic row locking in PostgreSQL transaction ensures zero overselling with instant rollback on conflict

#### 🗣️ คำอธิบายภาษาพูด (สคริปต์ซ้อมพูด ~ 50 วินาที):
> *"สไลด์นี้เป็นจุดทางเทคนิคฝั่ง Backend ที่ท้าทายที่สุดของโปรเจกต์นี้ครับ คือการแก้ปัญหา **Race Condition ตอนตัดสต็อกสินค้า**
> 
> ปัญหาคลาสสิกของเว็บ E-Commerce คือ ถ้าเราเขียนโค้ดแบบอ่านยอดสต็อกขึ้นมาดูก่อนว่าเหลือไหม แล้วค่อยสั่งตัด ถ้ามีลูกค้า 2 คนกดซื้อพร้อมกัน ทั้งคู่จะเห็นว่ามีของ และระบบจะสั่งตัดสต็อกซ้ำจนยอดติดลบ
> 
> วิธีที่ผมใช้แก้คือ **Atomic Conditional Update** ตามโค้ดบนสไลด์นี้เลยครับ ผมสั่ง `updateMany` ภายใต้ Database Transaction โดยใส่เงื่อนไขไปในคำสั่งเดียวเลยว่า `quantityAvailable` ต้องมากกว่าหรือเท่ากับจำนวนที่ขอซื้อ ให้ตัว PostgreSQL Engine เป็นคนตัดสินใจทันที ถ้ามีใครตัดไปก่อนหน้าแล้ว คำสั่งที่สองจะอัปเดตโดน 0 แถว ระบบจะรู้ทันทีและสั่ง Rollback ธุรกรรมทั้งหมด ทำให้รับประกันได้ 100% ว่าสต็อกไม่มีทางติดลบแน่นอนครับ"*

#### 📂 Code References (ไฟล์โค้ดอ้างอิงสำหรับศึกษาเชิงลึก):
* [apps/api/src/modules/orders/orders.service.ts#L417-L432](file:///Users/wiiznu/project/Nida_Project/apps/api/src/modules/orders/orders.service.ts#L417-L432) — Atomic Conditional Update (`updateMany` เงื่อนไข `gte` และ decrement สต็อกทันทีในระดับฐานข้อมูล)
* [apps/api/src/modules/orders/orders.service.ts#L393-L415](file:///Users/wiiznu/project/Nida_Project/apps/api/src/modules/orders/orders.service.ts#L393-L415) — ตรวจสอบและตัดโควตาสินค้าสั่งจองล่วงหน้า (Pre-order Quota Control)
* [apps/api/src/modules/orders/orders.service.ts#L438-L447](file:///Users/wiiznu/project/Nida_Project/apps/api/src/modules/orders/orders.service.ts#L438-L447) — บันทึกประวัติการตัดสต็อกลงตาราง `StockMovement` พร้อมยอดคงเหลือหลังตัด

---

### SLIDE 04: Order Lifecycle & Automated Restock Queue (⭐ Key Highlight)

#### 🖼️ Image on Slide (1 รูปเดียว):
> **Single Diagram: Order Lifecycle & BullMQ Delayed Queue with Omise Gateway (Render via Mermaid)**:
> 
> ```mermaid
> sequenceDiagram
>     autonumber
>     actor Client as Customer (Storefront)
>     participant API as NestJS Order API
>     participant Omise as Omise Gateway (PromptPay / 3DS)
>     participant DB as PostgreSQL (Prisma Tx)
>     participant Queue as Redis (BullMQ Queue)
>     participant Worker as Order Lifecycle Worker
> 
>     Client->>API: 1. Checkout (Validate expectedPrice vs DB)
>     API->>DB: 2. Atomic Tx: Deduct Stock + Create Order (PENDING)
>     API->>Omise: 3. Create Charge (expires_at: +15m)
>     Omise-->>API: 4. Return SVG QR / 3DS Authorize URI
>     API->>Queue: 5. Schedule Order Timeout (Delayed Job: 15 min)
>     API-->>Client: 6. Return Order + Omise Payment Details
> 
>     alt Customer Pays on Time (Omise Webhook)
>         Omise->>API: 7. Webhook: charge.complete (successful)
>         API->>Queue: 8. Cancel Delayed Job (cancelOrderTimeout)
>         API->>DB: 9. Atomic Tx: Payment CAPTURED + Order PAID + Tax Invoice
>     else 15 Minutes Expired (Unpaid Order)
>         Queue->>Worker: 7. Trigger Timeout Job (15m Expired)
>         Worker->>DB: 8. Auto-Cancel Order & Restore Stock (+quantityAvailable)
>     end
> ```

#### 📝 Slide Content (English):
* **Price Tampering Protection**: Real-time server price validation rejecting client-side tampering (HTTP 409 Conflict)
* **Immutable Financial Snapshot**: Order items and specifications permanently captured as static JSON snapshots
* **Gateway Expiration Sync**: Omise Charge time-limit (15m) synchronized with Redis BullMQ delayed queue
* **Automated Restock Worker**: Background worker automatically cancelling unpaid orders and restoring inventory

#### 🗣️ คำอธิบายภาษาพูด (สคริปต์ซ้อมพูด ~ 50 วินาที):
> *"ต่อจากเรื่องการตัดสต็อก สไลด์นี้เป็นเรื่อง **วงจรชีวิตคำสั่งซื้อและระบบคืนสต็อกอัตโนมัติที่ซิงค์กับ Omise Gateway** ครับ
> 
> ในระบบนี้ เรามีเกราะป้องกันสำคัญที่ทำงานสอดประสานกัน:
> 1. **Price Tampering & Snapshot**: ทุกครั้งที่ลูกค้ากดสั่งซื้อ เราจะตรวจราคาจากหน้าบ้านเทียบกับราคาจริงบน Database ทันที ถ้าพบการดัดแปลงราคาจะถูกตีกลับด้วย **HTTP 409 Conflict** และข้อมูลสเปกสินค้าจะถูกบันทึกเป็น **JSON Snapshot** ทันที
> 2. **Omise Expiration Sync**: หลังตัดสต็อกสำเร็จ ระบบจะสร้าง Charge ไปที่ Omise โดยส่ง `expires_at` หมดอายุใน 15 นาที พร้อมส่ง Delayed Job เข้า **Redis BullMQ** นับถอยหลัง 15 นาทีเท่ากันเป๊ะ
> 3. **Lifecycle Reconciliation**: ถ้าลูกค้าชำระเงินสำเร็จ Omise Webhook จะยิงเข้ามาปลดสถานะเป็น PAID และ **สั่งยกเลิกคิวใน Redis ทันที** แต่ถ้าลูกค้าปิดจอหนีไป ครบ 15 นาที BullMQ Worker จะตื่นขึ้นมา **Auto-Cancel ออเดอร์และดึงสต็อกกลับมาคืนคลังให้อัตโนมัติ** ทำให้สต็อกหมุนเวียนได้จริงและไม่มีสินค้าค้างสต็อกฟรีครับ"*

#### 📂 Code References (ไฟล์โค้ดอ้างอิงสำหรับศึกษาเชิงลึก):
* [apps/api/src/modules/orders/orders.service.ts#L176-L246](file:///Users/wiiznu/project/Nida_Project/apps/api/src/modules/orders/orders.service.ts#L176-L246) — ตรวจสอบราคาหน้าบ้าน vs เซิร์ฟเวอร์ และโยน HTTP 409 `PRICE_MISMATCH` เมื่อพบการดัดแปลงราคา
* [apps/api/src/modules/orders/orders.service.ts#L201-L236](file:///Users/wiiznu/project/Nida_Project/apps/api/src/modules/orders/orders.service.ts#L201-L236) — สร้าง Immutable Product Snapshot บันทึกสเปกลงออเดอร์
* [apps/api/src/modules/order-lifecycle/order-lifecycle-producer.service.ts#L33-L65](file:///Users/wiiznu/project/Nida_Project/apps/api/src/modules/order-lifecycle/order-lifecycle-producer.service.ts#L33-L65) — `scheduleOrderTimeout` ส่ง Delayed Job เข้า Redis/BullMQ นับถอยหลัง 15 นาที
* [apps/api/src/modules/order-lifecycle/workers/order-timeout.worker.ts#L30-L113](file:///Users/wiiznu/project/Nida_Project/apps/api/src/modules/order-lifecycle/workers/order-timeout.worker.ts#L30-L113) — Worker ประมวลผล Timeout ยกเลิกออเดอร์และดึงสต็อกกลับมาบวกคืนคลังอัตโนมัติ (`increment: item.quantity`)

---

### SLIDE 05: Payment Gateway & Webhook Reconciliation (Omise)

#### 🖼️ Image on Slide (1 รูปเดียว):
> **Single Diagram: End-to-End Payment & Refund Flow (Render via Mermaid)**:
> 
> ```mermaid
> flowchart TD
>     subgraph STEP1["1. Customer Checkout & Dynamic QR"]
>         direction LR
>         STORE["Storefront (Next.js)"] -->|1. Request PromptPay| CUST_API["Customer API (NestJS)"]
>         CUST_API <-->|2. Generate QR| OMISE1["Omise Gateway"]
>     end
> 
>     subgraph STEP2["2. Webhook Reconciliation & State Sync"]
>         direction LR
>         OMISE2["Omise Gateway"] -->|3. charge.complete| WEBHOOK["Webhook Handler"]
>         WEBHOOK -->|4. Mark PAID| DB[("PostgreSQL")]
>     end
> 
>     subgraph STEP3["3. Admin Direct Refund"]
>         direction LR
>         ADMIN["Admin Portal (React Vite)"] -->|5. Trigger Refund| ADMIN_API["Admin API (NestJS)"]
>         ADMIN_API -->|6. Execute Refund| OMISE3["Omise Gateway"]
>     end
> 
>     STEP1 --> STEP2
>     STEP2 --> STEP3
> 
>     %% Styling
>     classDef clientStyle fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#f8fafc
>     classDef apiStyle fill:#1e1b4b,stroke:#818cf8,stroke-width:2px,color:#f8fafc
>     classDef omiseStyle fill:#064e3b,stroke:#34d399,stroke-width:2px,color:#f8fafc
> 
>     class STORE,ADMIN clientStyle
>     class CUST_API,WEBHOOK,ADMIN_API apiStyle
>     class OMISE1,OMISE2,OMISE3,DB omiseStyle
> ```

#### 📝 Slide Content (English):
* **Dynamic Payment Capture**: Direct Omise integration generating time-bound PromptPay QR codes and credit card charges
* **Idempotent Webhook Processing**: Asynchronous webhook handler updating order states with deduplication guards against duplicate events
* **Integrated Admin Refunds**: Back-office admin portal directly triggers gateway refunds with full audit logging and inventory adjustments

#### 🗣️ คำอธิบายภาษาพูด (สคริปต์ซ้อมพูด ~ 45 วินาที):
> *"ถัดมาเป็นหัวใจสำคัญของ E-Commerce คือ **ระบบรับชำระเงินและการคืนเงินผ่าน Omise Payment Gateway** ครับ
> 
> ในโปรเจกต์นี้เราเชื่อมต่อกับ Gateway จริงทั้งระบบ:
> * **ฝั่งหน้าร้าน**: ลูกค้าสามารถเลือกจ่ายได้ทั้งบัตรเครดิต หรือ **Dynamic PromptPay QR Code** ที่สร้างขึ้นมาตามยอดเงินและมีเวลากำกับชัดเจน
> * **ฝั่ง Webhook & ความปลอดภัย**: เมื่อลูกค้าสแกนจ่ายเงินสำเร็จ Omise จะยิง Webhook กลับมา เรามีระบบ **Idempotency Check** ตรวจสอบเพื่อป้องกันการประมวลผลซ้ำ และอัปเดตสถานะของออเดอร์เป็น `PAID` พร้อมส่งอีเมลใบเสร็จให้ลูกค้าแบบ Asynchronous
> * **ฝั่งหลังบ้าน (Refund)**: แอดมินสามารถกดยกเลิกและทำเรื่อง **Refund คืนเงิน** ให้ลูกค้าได้โดยตรงจากหน้า Admin Dashboard โดย Admin API จะยิงคำสั่งไปที่ Omise เพื่อโอนเงินคืนให้ลูกค้าและปรับยอดสต็อกคืนคลังในคำสั่งเดียวครับ"*

#### 📂 Code References (ไฟล์โค้ดอ้างอิงสำหรับศึกษาเชิงลึก):
* [apps/api/src/modules/orders/omise.service.ts#L30-L75](file:///Users/wiiznu/project/Nida_Project/apps/api/src/modules/orders/omise.service.ts#L30-L75) — `createPromptPayCharge` ยิง API ขอ Dynamic QR Code จาก Omise พร้อมเวลากำกับ
* [apps/api/src/modules/orders/orders.controller.ts#L109-L117](file:///Users/wiiznu/project/Nida_Project/apps/api/src/modules/orders/orders.controller.ts#L109-L117) — Route Endpoint `@Post('webhook/omise')` สำหรับรับ Webhook Event
* [apps/api/src/modules/orders/orders.service.ts#L1429-L1510](file:///Users/wiiznu/project/Nida_Project/apps/api/src/modules/orders/orders.service.ts#L1429-L1510) — `handleOmiseWebhook` ตรวจสอบสถานะ `charge.complete` และเปลี่ยนสถานะ Order เป็น `PAID`
* [apps/admin-api/src/modules/orders/orders.service.ts#L1310-L1360](file:///Users/wiiznu/project/Nida_Project/apps/admin-api/src/modules/orders/orders.service.ts#L1310-L1360) — Admin ฟังก์ชันสั่ง Refund คืนเงินผ่าน Omise Gateway และปรับปรุงสถานะทางการเงิน
* [apps/admin-api/src/modules/orders/payment-gateway/omise-payment-gateway.provider.ts#L183-L225](file:///Users/wiiznu/project/Nida_Project/apps/admin-api/src/modules/orders/payment-gateway/omise-payment-gateway.provider.ts#L183-L225) — ผู้ให้บริการ Omise ฝั่ง Admin API จัดการคำสั่ง Refund จริง

---

### SLIDE 06: Hybrid Authentication & Session Revocation

#### 🖼️ Image on Slide (1 รูปเดียว):
> **Single Diagram: Dual-Token Flow (Render via Mermaid)**:
> 
> ```mermaid
> flowchart LR
>     CLIENT["Client App"]
> 
>     subgraph FAST["1. Fast Path (Stateless ~1ms)"]
>         direction TB
>         ACCESS["Access Token<br/><b>JWT (15 min)</b>"] -->|Verify Signature| GUARD["NestJS Guard<br/>(No DB Query)"]
>     end
> 
>     subgraph STATE["2. Stateful Session & Revocation"]
>         direction TB
>         REFRESH["Refresh Token<br/><b>7 Days</b>"] <-->|Validate & Rotate| REDIS[("Redis Session<br/>IP + UserAgent")]
>         REVOKE["Admin / Logout"] -.->|Delete Session Key| REDIS
>     end
> 
>     CLIENT --> FAST
>     CLIENT -.->|When Access Token Expires| STATE
> 
>     classDef clientStyle fill:#0f172a,stroke:#38bdf8,stroke-width:2px,color:#f8fafc
>     classDef fastStyle fill:#064e3b,stroke:#34d399,stroke-width:2px,color:#f8fafc
>     classDef stateStyle fill:#451a03,stroke:#fb923c,stroke-width:2px,color:#f8fafc
> 
>     class CLIENT clientStyle
>     class ACCESS,GUARD fastStyle
>     class REFRESH,REDIS,REVOKE stateStyle
> ```

#### 📝 Slide Content (English):
* **Dual-Token Architecture**: Balances stateless performance for API calls with stateful control for security
* **Stateless Access Token (JWT 15m)**: Verified instantly by NestJS Guards at microsecond speed without database overhead
* **Stateful Session & Revocation (Redis 7d)**: Stores active sessions with IP/User-Agent, enabling immediate session invalidation

#### 🗣️ คำอธิบายภาษาพูด (สคริปต์ซ้อมพูด ~ 40 วินาที):
> *"ถัดมาเป็นเรื่องระบบยืนยันตัวตน (Authentication) ครับ โจทย์คือทำยังไงให้ระบบตรวจสอบสิทธิ์ได้เร็ว แต่ถ้ามีเหตุฉุกเฉินต้องสั่งตัดสิทธิ์ผู้ใช้ได้ทันที
> 
> ผมเลยออกแบบเป็น **Hybrid Dual-Token** ตามในไดอะแกรมนี้ครับ
> ฝั่งการเรียกใช้งานปกติ เราใช้ **Access Token เป็น JWT อายุสั้น 15 นาที** ข้อดีคือ Guard ของ NestJS สามารถถอดรหัสตรวจสิทธิ์ได้ทันทีแบบ Stateless โดยไม่ต้องไปเสียเวลาคิวรีฐานข้อมูล
> 
> แต่สำหรับ **Refresh Token อายุ 7 วัน เราจะบันทึกไว้ใน Redis Session ครับ** ตรงนี้ช่วยปิดจุดอ่อนของ JWT เพราะถ้าวันไหนแอดมินถูกระงับสิทธิ์ หรือลูกค้าทำมือถือหาย เราแค่สั่งลบ Key ใน Redis ทิ้งไป พอ Access Token เดิมหมดอายุ ระบบจะตัดการเข้าถึงทันที ถือว่าได้ทั้งความเร็วและความปลอดภัยควบคู่กันครับ"*

#### 📂 Code References (ไฟล์โค้ดอ้างอิงสำหรับศึกษาเชิงลึก):
* [apps/admin-api/src/modules/auth/strategies/jwt.strategy.ts](file:///Users/wiiznu/project/Nida_Project/apps/admin-api/src/modules/auth/strategies/jwt.strategy.ts) — Passport JWT Strategy ถอดรหัสตรวจ Signature แบบ Stateless ในระดับไมโครวินาที
* [apps/admin-api/src/modules/auth/guards/jwt-auth.guard.ts](file:///Users/wiiznu/project/Nida_Project/apps/admin-api/src/modules/auth/guards/jwt-auth.guard.ts) — NestJS AuthGuard สกัดกั้นและตรวจสอบ Access Token
* [apps/admin-api/src/modules/auth/auth.service.ts#L280-L310](file:///Users/wiiznu/project/Nida_Project/apps/admin-api/src/modules/auth/auth.service.ts#L280-L310) — ฟังก์ชัน `revokeAllUserSessions` สั่งลบ Session Keys ใน Redis ทันทีเมื่อสั่งระงับสิทธิ์

---

### SLIDE 07: Testing Discipline & Code Quality

#### 🖼️ Image on Slide (1 รูปเดียว):
> **Single Image: Terminal Screenshot of Vitest Execution**:
> *(แคปภาพ Terminal ที่รันคำสั่ง `npm run test` แล้วขึ้นผลผ่านสีเขียวทั้งหมด 1 รูป ชัดเจน)*
> 
> ```bash
> ✓ test/orders/orders.service.spec.ts (14 tests) 182ms
> ✓ test/orders/order-lifecycle-status.spec.ts (8 tests) 94ms
> ✓ test/auth/auth.service.spec.ts (10 tests) 112ms
> 
> Test Files  3 passed (3)
> Tests       32 passed (32)
> Duration    1.84s
> ```

#### 📝 Slide Content (English):
* **Type Safety & Data Integrity**: Zero `any` policy with strict Zod validation schemas and mandatory SQL database migrations
* **Automated Unit Testing (Vitest)**: Fast test suite running in < 2s with isolated mocks for external gateways (Omise, Prisma)
* **Code Ownership**: AI tools leveraged for boilerplate velocity while core architectural logic is thoroughly verified and tested

#### 🗣️ คำอธิบายภาษาพูด (สคริปต์ซ้อมพูด ~ 40 วินาที):
> *"ถัดมาเป็นเรื่องคุณภาพของโค้ดและการทดสอบครับ
> 
> ในโปรเจกต์นี้เราตั้งกฎเหล็กไว้ชัดเจนครับ เช่น **Zero `any` Policy** ห้ามใช้ `any` เด็ดขาด ข้อมูลที่รับเข้ามาต้องผ่าน Zod Validation ทั้งหมด และถ้ามีการแก้โครงสร้างฐานข้อมูล จะต้องสร้างไฟล์ SQL Migration เสมอ
> 
> และตามภาพ Terminal บนสไลด์นี้ เราเขียนชุดทดสอบ Unit Test ด้วย **Vitest** ครอบคลุมทั้งกรณีปกติและกรณีที่เกิด Error โดยใช้การ Mock เซอร์วิสภายนอกอย่าง Omise Payment Gateway ทำให้เราจำลองเคสที่บัตรเครดิตถูกตัดไม่ผ่าน หรือของหมด ได้อย่างปลอดภัยโดยไม่ต้องจ่ายเงินจริง และรันเทสผ่านทั้งหมดในเวลาไม่ถึง 2 วินาที
> 
> โค้ดทั้งหมดในโปรเจกต์นี้ แม้จะมีบางส่วนที่ผมใช้ AI ช่วยร่าง Boilerplate เพื่อความรวดเร็ว แต่ผมเป็นคน Review ตรวจสอบตรรกะ และเขียน Unit Test กำกับเองทุกจุด ทำให้ผมเข้าใจและเป็นเจ้าของโค้ดทุกบรรทัดอย่างแท้จริงครับ"*

#### 📂 Code References (ไฟล์โค้ดอ้างอิงสำหรับศึกษาเชิงลึก):
* [apps/api/test/orders/orders.service.spec.ts](file:///Users/wiiznu/project/Nida_Project/apps/api/test/orders/orders.service.spec.ts) — ชุด Unit Test ฝั่ง Customer API ทดสอบการตัดสต็อก, ราคาไม่ตรง (409), และ Happy Path
* [apps/admin-api/test/orders/orders.service.spec.ts](file:///Users/wiiznu/project/Nida_Project/apps/admin-api/test/orders/orders.service.spec.ts) — ชุด Unit Test ฝั่ง Admin API ทดสอบการจัดการคำสั่งซื้อและ Refund
* [packages/database/prisma/migrations/](file:///Users/wiiznu/project/Nida_Project/packages/database/prisma/migrations/) — โฟลเดอร์ประวัติ SQL Migrations ตามระเบียบวินัย Database
* [packages/validators/src/](file:///Users/wiiznu/project/Nida_Project/packages/validators/src/) — แหล่งรวม Zod Schemas กลาง ป้องกันการเขียน `any` และกรองข้อมูลทุกขาเข้า

---

### SLIDE 08: Work Experience — Web Developer Intern (Digio) 💼

#### 🖼️ Image on Slide (Layout from Template):
> **Split Layout with 3 Feature Cards & Digio Visuals**:
> * **Header / Subtitle**: `Web Developer Intern ↗` | `Digio (Thailand) Co., Ltd. · April 2025 – October 2025`
> * **Card 1 (Top Left)**: `Banking Admin Portal` — Assisted in maintaining banking admin portal by implementing UI, complex data filtering, and authoring unit tests using Jest.
> * **Card 2 (Top Middle)**: `Server-Side Audit Logging` — Refactored audit logging mechanism from client-side to server-side with Zod validation to secure critical transaction logs against tampering.
> * **Card 3 (Top Right)**: `DigiShop & DigiPay API` — Designed core relational database schema, developed Admin and Merchant portals, and integrated DigiPay API as reference gateway implementation.
> * **Bottom Visuals**: Team photo + Digio Payment Simplified logo and dashboard mockup.

#### 📝 Slide Content (English - 3 Cards):
* **Banking Admin Portal**: Implemented responsive UI components, complex transaction data filtering, and authoring unit tests using Jest
* **Server-Side Audit Logging**: Refactored audit logging from client-side to server-side with Zod validation to secure critical logs against tampering
* **DigiShop & DigiPay API**: Designed relational database schema, built Admin/Merchant portals, and integrated DigiPay payment gateway API

#### 🗣️ คำอธิบายภาษาพูด (สคริปต์ซ้อมพูด ~ 45 วินาที):
> *"ถัดมาเป็นประสบการณ์ฝึกงานของผมครับ ผมได้มีโอกาสฝึกงานในตำแหน่ง **Web Developer Intern ที่ Digio (Thailand)** เป็นเวลา 7 เดือน (เม.ย. - ต.ค. 2025) ซึ่งเป็นบริษัทชั้นนำด้าน Payment Solution ในไทยครับ
> 
> งานที่ผมได้รับมอบหมายและได้ลงมือทำจริงมี 3 ส่วนหลักครับ:
> 1. **Banking Admin Portal**: ช่วยดูแลและพัฒนาหน้าเว็บแอดมินสำหรับฝั่งธนาคาร ทำพวกระบบกรองข้อมูล (Data Filtering) ที่มีความซับซ้อนในการค้นหาธุรกรรม และเขียน Unit Test ด้วย Jest ครับ
> 2. **Server-Side Audit Logging**: ได้ทำการ Refactor ระบบบันทึกประวัติการทำงาน (Audit Log) จากเดิมที่บันทึกจากฝั่ง Client ย้ายมาจัดการที่ฝั่ง Server ทั้งหมด พร้อมใช้ Zod ตรวจสอบ Schema เพื่อป้องกันไม่ให้ข้อมูลประวัติธุรกรรมถูกดัดแปลงหรือปลอมแปลงได้
> 3. **DigiShop & DigiPay API**: ได้ร่วมออกแบบโครงสร้างฐานข้อมูล (Relational Database Schema) สำหรับระบบร้านค้า พัฒนาหน้าเว็บสำหรับ Merchant กับ Admin และเชื่อมต่อกับ DigiPay API ซึ่งเป็น Payment Gateway ของบริษัทครับ
> 
> ประสบการณ์จาก Digio ทำให้ผมได้ซึมซับเรื่องความถูกต้องของข้อมูล (Data Integrity) และมาตรฐานความปลอดภัยของระบบการเงินมาอย่างมากครับ"*

---

### SLIDE 09: What Exp. Brings (Synthesis & Closing) 🌟

#### 🖼️ Image on Slide (Layout from Template):
> **4-Card Grid surrounding Center Dev Setup Image**:
> * **Left Column (Title & Lead)**:
>   * `What Exp. Brings ↗`
>   * *"Connecting practical payment experience from Digio internship with full-stack development in Nida, focusing on data integrity, concurrency, and clean code."*
> * **Top-Left Card**: `Payment & Gateway Workflows` — Payment flows at Digio & Omise integration in Nida
> * **Top-Right Card**: `Full-Stack Development` — Next.js, React Vite & NestJS modular APIs
> * **Bottom-Left Card**: `Data Security & Concurrency` — Server-side audit logging, Zod validation & atomic stock locking
> * **Bottom-Right Card**: `Testing & Code Quality` — Unit testing with Jest & Vitest, SQL migrations & strict TypeScript
> * **Center Image**: Photo of engineering workspace / laptop setup.

#### 📝 Slide Content (English - 4 Bullets):
* **Payment & Gateway Workflows**: Hands-on experience with payment flows at Digio and live Omise integration in Nida
* **Full-Stack Development**: Building client apps in Next.js & React paired with modular NestJS backend APIs
* **Data Security & Concurrency**: Implementing server-side audit logging, Zod validation, and atomic stock deductions
* **Testing & Code Quality**: Writing unit tests with Jest & Vitest (mocking race conditions, price tampering & gateway errors)

#### 🗣️ คำอธิบายภาษาพูด (สคริปต์ซ้อมพูด ~ 50 วินาที):
> *"และสไลด์นี้เป็นบทสรุปสิ่งที่ผมได้เรียนรู้จากการเชื่อมโยงทั้งช่วงฝึกงานที่ Digio และการทำโปรเจกต์ Nida เข้าด้วยกันครับ
> 
> ถ้าสรุปเป็น 4 ด้านหลักๆ:
> 1. **Payment & Gateway Workflows**: ได้เข้าใจโฟลว์ระบบชำระเงินตั้งแต่ตอนฝึกงานที่ Digio และนำมาต่อยอดต่อกับ Omise ในโปรเจกต์ Nida ได้จริง
> 2. **Full-Stack Development**: พัฒนาได้ครบวงจรทั้งหน้าบ้าน Next.js กับ React และหลังบ้าน NestJS
> 3. **Data Security & Concurrency**: ให้ความสำคัญกับการตรวจสอบข้อมูลฝั่ง Server, การทำ Audit Log และการล็อคสต็อกในฐานข้อมูลไม่ให้ติดลบ
> 4. **Testing & Code Quality**: มีวินัยในการเขียน Unit Test ทั้ง Jest และ Vitest ครับ โดยไม่ได้เทสแค่เคสที่ผ่านปกติ แต่เราเทสเคสจำลองสถานการณ์จริง เช่น:
>    * จำลองว่ามีคนแย่งตัดสต็อกชิ้นสุดท้ายไปก่อนหน้า (`updateMany count: 0`) ระบบต้อง Rollback ทันที
>    * จำลองว่าราคาหน้าบ้านไม่ตรงกับฐานข้อมูล ระบบต้องตีกลับด้วย **HTTP 409 Conflict** ทันที
>    * และใช้การ Mock เซอร์วิสภายนอกอย่าง Omise ทำให้รันเทสมากกว่า 30 เคสผ่านได้ในเวลาไม่ถึง 2 วินาทีครับ
> 
> ทั้งหมดนี้คือสิ่งที่ผมตั้งใจฝึกฝน และพร้อมนำมาปรับใช้ทำงานร่วมกับทีม Mtel ได้ตั้งแต่วันแรกครับ ขอบคุณคณะกรรมการทุกท่านมากครับ"*

#### 🧪 Concrete Testing Examples (ตัวอย่างเคสทดสอบจริงที่ยกพูดได้):
* **Race Condition Stock Test**: [apps/api/test/orders/orders.service.spec.ts#L154](file:///Users/wiiznu/project/Nida_Project/apps/api/test/orders/orders.service.spec.ts#L154) — จำลอง `updateMany: { count: 0 }` สกัดกั้นการสั่งซื้อซ้ำซ้อน
* **Price Tampering (HTTP 409)**: [apps/api/test/orders/orders.service.spec.ts#L209](file:///Users/wiiznu/project/Nida_Project/apps/api/test/orders/orders.service.spec.ts#L209) — ตรวจสอบ `expectedPrice !== unitPrice` โยน `ConflictException ('PRICE_MISMATCH')`
* **Payment Security Guard**: [apps/api/test/orders/orders.service.spec.ts#L1119](file:///Users/wiiznu/project/Nida_Project/apps/api/test/orders/orders.service.spec.ts#L1119) — ตรวจสอบว่าจ่ายบัตรเครดิตโดยไม่มี `omiseToken` ต้องถูกปฏิเสธทันที
* **Isolated Mocking**: Mocking Prisma, Omise, Redis และ Mailer ทำให้รันเทส 30+ เคสผ่าน 100% ภายใน 1.84 วินาที

---

### SLIDE 10: Thank You & Q&A (Closing) 🤝

#### 🖼️ Image on Slide:
> **Minimalist Closing Layout**:
> * **Center Header**: `Thank You`
> * **Subtitle**: `Open for Questions & Discussion`
> * **Candidate Info Badges**:
>   * `Full-Stack Developer Candidate`
>   * `GitHub | LinkedIn | Email`
> * *(Optional Visual)*: Clean QR Code linking to GitHub Repository / Live Project.

#### 📝 Slide Content (English):
* **Thank You for Your Time and Consideration**
* **Project Repository**: Nida Full-Stack E-Commerce Monorepo
* **Open for Discussion**: Ready for technical Q&A, codebase walk-through, or system architecture deep-dive

#### 🗣️ คำอธิบายภาษาพูด (สคริปต์ซ้อมพูด ~ 15 วินาที):
> *"ขอขอบคุณคณะกรรมการทุกท่านเป็นอย่างสูงสำหรับเวลาและโอกาสในการนำเสนอวันนี้ครับ 
> 
> ต่อไปเป็นช่วง Q&A ผมยินดีตอบทุกคำถาม ทั้งเรื่องโค้ด สถาปัตยกรรมระบบ หรือข้อเสนอแนะต่างๆ อย่างเต็มที่ครับ ขอบคุณครับ"*

---

## 💡 Quick Tips for the Interview
* **Slide is in English, Speak in Thai**: สไลด์ภาษาอังกฤษจะดูเป็นมืออาชีพและได้มาตรฐานสากล ส่วนการพูดอธิบายเป็นภาษาไทยตามธรรมชาติจะช่วยให้สื่อสารได้อย่างมั่นใจ ไม่เกร็ง และตอบข้อซักถามได้อย่างลื่นไหล
* **Point to the Diagram**: ใช้เมาส์ชี้ไปที่จุดสำคัญบนสไลด์ เช่น *"In this code block..."* หรือ *"ในกล่องสีเขียวนี้..."* ช่วยดึงดูดสายตาผู้สัมภาษณ์ได้ดีมากครับ
