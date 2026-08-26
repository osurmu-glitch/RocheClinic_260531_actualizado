import { useState, useEffect, useRef } from "react";
import img001 from "./assets/product_001.jpg";
import img002 from "./assets/product_002.jpg";
import img003 from "./assets/product_003.jpg";
import img004 from "./assets/product_004.jpg";
import img005 from "./assets/product_005.jpg";
import img006 from "./assets/product_006.jpg";
import img007 from "./assets/product_007.jpg";
import img008 from "./assets/product_008.jpg";
import img009 from "./assets/product_009.jpg";
import img010 from "./assets/product_010.jpg";
import img011 from "./assets/product_011.jpg";
import img012 from "./assets/product_012.jpg";
import img013 from "./assets/product_013.jpg";
import img014 from "./assets/product_014.jpg";
import img015 from "./assets/product_015.jpg";
import img016 from "./assets/product_016.jpg";
import img017 from "./assets/product_017.jpg";
import img018 from "./assets/product_018.jpg";
import img019 from "./assets/product_019.jpg";
import img020 from "./assets/product_020.jpg";
import img021 from "./assets/product_021.jpg";
import img022 from "./assets/product_022.jpg";
import img023 from "./assets/product_023.jpg";
import img024 from "./assets/product_024.jpg";
import img025 from "./assets/product_025.jpg";
import img026 from "./assets/product_026.jpg";
import img027 from "./assets/product_027.jpg";
import img028 from "./assets/product_028.jpg";
import img029 from "./assets/product_029.jpg";
import img030 from "./assets/product_030.jpg";
import img031 from "./assets/product_031.jpg";
import img032 from "./assets/product_032.jpg";
import img033 from "./assets/product_033.jpg";
import img034 from "./assets/product_034.jpg";
import img035 from "./assets/product_035.jpg";
import img036 from "./assets/product_036.jpg";
import img037 from "./assets/product_037.jpg";
import img038 from "./assets/product_038.jpg";
import img039 from "./assets/product_039.jpg";
import img040 from "./assets/product_040.jpg";
import img041 from "./assets/product_041.jpg";
import img042 from "./assets/product_042.jpg";
import img043 from "./assets/product_043.jpg";
import img044 from "./assets/product_044.jpg";
import img045 from "./assets/product_045.jpg";
import img046 from "./assets/product_046.jpg";
import img047 from "./assets/product_047.jpg";
import img048 from "./assets/product_048.jpg";
import img049 from "./assets/product_049.jpg";
import img050 from "./assets/product_050.jpg";
import img051 from "./assets/product_051.jpg";
import img052 from "./assets/product_052.jpg";
import img053 from "./assets/product_053.jpg";
import img054 from "./assets/product_054.jpg";
import img055 from "./assets/product_055.jpg";
import img056 from "./assets/product_056.jpg";
import img057 from "./assets/product_057.jpg";


// Exact CDI-style palette with Roche blue
const WHITE      = "#FFFFFF";
const BEIGE      = "#ECE8E5";   // CDI hero background
const BEIGE_MID  = "#E0DAD6";   // slightly darker beige for sections
const BEIGE_DARK = "#D9CFC5";   // logo beige
const BORDERGREY = "#D8D2CD";
const TEXTGREY   = "#666666";
const DARKGREY   = "#333333";
const NEAR_BLACK = "#1A1A1A";   // CDI button / strong text
const BLUE       = "#788AA8";   // Roche blue
const BLUE_DARK  = "#5C6E8A";
const BLUE_LIGHT = "#EEF0F5";

const fonts = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400;1,500&family=Lato:wght@300;400;700&display=swap');
  *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body { font-family: 'Lato', sans-serif; background: ${BEIGE}; color: ${DARKGREY}; -webkit-font-smoothing: antialiased; }
  .fade-in { opacity: 0; transform: translateY(20px); transition: opacity 0.7s ease, transform 0.7s ease; }
  .fade-in.visible { opacity: 1; transform: translateY(0); }
  .cart-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.35); z-index: 200; }
  .cart-panel { position: fixed; top: 0; right: 0; bottom: 0; width: 380px; background: ${WHITE}; z-index: 201; display: flex; flex-direction: column; box-shadow: -2px 0 30px rgba(0,0,0,0.08); }
  /* Mobile menu overlay */
  .mobile-menu { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: ${WHITE}; z-index: 150; display: flex; flex-direction: column; padding: 2rem; overflow-y: auto; }
  @media (max-width: 768px) {
    .cart-panel { width: 100vw; }
    .top-info-bar span { font-size: 10px !important; letter-spacing: 1px !important; }
    .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
    .stats-grid > div { border-right: none !important; border-bottom: 1px solid ${BORDERGREY}; }
    .stats-grid > div:nth-child(1),
    .stats-grid > div:nth-child(2) { border-right: 1px solid ${BORDERGREY} !important; }
    .stats-grid > div:nth-child(3),
    .stats-grid > div:nth-child(4) { border-bottom: none; }
    .services-grid { grid-template-columns: 1fr !important; }
    .products-grid { grid-template-columns: repeat(2, 1fr) !important; }
    .contact-grid { grid-template-columns: 1fr !important; }
    .sobre-grid { grid-template-columns: 1fr !important; }
    .doctor-cards { flex-direction: column !important; }
    .cat-tabs { overflow-x: auto; padding-bottom: 8px; }
    .cat-tabs::-webkit-scrollbar { height: 3px; }
    .cat-tabs::-webkit-scrollbar-thumb { background: ${BORDERGREY}; }
  }
  @media (max-width: 480px) {
    .products-grid { grid-template-columns: 1fr !important; }
  }
`;

const services = [
  { icon: "derm", title: "Dermatología Clínica", desc: "Acné, rosácea, melasma, manchas solares, eccema, verrugas, cáncer de piel y mucho más. Diagnóstico y tratamiento con el rigor de la medicina especializada.", items: [
    { title: "Acné", detail: null },
    { title: "Rosácea", detail: null },
    { title: "Manchas solares", detail: null },
    { title: "Melasma", detail: null },
    { title: "Verrugas víricas", detail: null },
    { title: "Fibromas blandos", detail: null },
    { title: "Queratosis seborreicas", detail: null },
    { title: "Lunares (nevus)", detail: null },
    { title: "Cáncer de piel", detail: null },
  ]},
  { icon: "hair", title: "Tricología y Trasplante Capilar", desc: "Diagnóstico y tratamiento integral del cabello y cuero cabelludo. Mesoterapia capilar personalizada y PRP. Restauración capilar mediante trasplante FUE con técnicas DHI y zafiro, con o sin rasurado.", items: [
    { title: "Diagnóstico capilar", detail: "Estudio del cabello y cuero cabelludo, medicación individualizada" },
    { title: "Biopsia de cuero cabelludo", detail: null },
    { title: "Mesoterapia capilar personalizada", detail: "Fórmula individualizada según cada patología" },
    { title: "PRP — Plasma Rico en Plaquetas", detail: "Estimulación capilar con plasma propio" },
    { title: "Trasplante capilar FUE", detail: "Implantación DHI o zafiro, con o sin rasurado" },
  ]},
  { icon: "estet", title: "Medicina Estética", desc: "Tratamientos faciales que combinan la ciencia médica con el arte del rejuvenecimiento. Bótox, ácido hialurónico, bioestimuladores, peelings químicos y más.", items: [
    { title: "Neuromoduladores (toxina botulínica)", detail: null },
    { title: "Infiltraciones con ácido hialurónico", detail: null },
    { title: "Estimuladores de colágeno", detail: null },
    { title: "Mesoterapia facial con Plasma Rico en Plaquetas (PRP)", detail: null },
    { title: "Hidratación facial con Skinbooster", detail: null },
    { title: "Combinación PRP + Skinboosters", detail: null },
    { title: "Peelings químicos para manchas", detail: null },
    { title: "Mesoterapia despigmentante", detail: null },
    { title: "Cosmética médica y cremas con formulaciones farmacéuticas personalizadas", detail: null },
  ]},
  { icon: "prev", title: "Cirugía Dermatológica", desc: "Extirpación de lunares (nevus), cáncer de piel, verrugas y reconstrucción de lóbulo rasgado. Procedimientos quirúrgicos dermatológicos con la máxima precisión y seguridad.", items: [
    { title: "Lesiones benignas de piel", detail: null },
    { title: "Fibromas", detail: null },
    { title: "Queratosis seborreicas", detail: null },
    { title: "Verrugas", detail: null },
    { title: "Nevus melanocíticos", detail: null },
    { title: "Biopsias cutáneas", detail: null },
    { title: "Cirugía del cáncer de piel (melanoma, carcinomas)", detail: null },
    { title: "Cirugía de agujeros rasgados de orejas", detail: null },
  ]},
  { icon: "cosm", title: "Recomendaciones Cosméticas Personalizadas", desc: "Cada piel es única. Nuestras especialistas seleccionan y prescriben los productos más adecuados para tu piel tras una valoración individualizada. Trabajamos con cosmética médica de alta eficacia: fotoprotectores, antioxidantes, despigmentantes, retinol y suplementos.", items: [
    { title: "Diagnóstico y valoración personalizada de tu piel", detail: null },
    { title: "Prescripción de cosmética médica adaptada a tus necesidades", detail: null },
    { title: "Fotoprotectores de alta eficacia", detail: null },
    { title: "Antioxidantes y vitamina C", detail: null },
    { title: "Despigmentantes para manchas", detail: null },
    { title: "Retinol y antiaging", detail: null },
    { title: "Suplementos nutricionales para piel y cabello", detail: null },
    { title: "Cremas con formulaciones farmacéuticas personalizadas", detail: null },
  ]},
];

const products = [
  { id: 171, lab: "Skin Clinic", name: "Aceite de Rosa Mosqueta", category: ["Antiedad", "Hidratación"], price: 24.0, img: img001, desc: "Gel regenerador de rosa mosqueta para todo tipo de pieles (30 ml). Con aceite de rosa mosqueta y vitamina E. Mejora el aspecto de cicatrices cerradas, hidrata y atenúa arrugas. Úsalo como booster añadido a tu crema habitual.", badge: null },
  { id: 172, lab: "Skin Clinic", name: "Rosanic Cream Color", category: "Hidratación", price: 38.0, img: img002, desc: "Crema hidronutritiva con color para pieles sensibles, rosácea y cuperosis (50 ml). Misma fórmula que Rosanic Cream con pigmentos que unifican el tono y atenúan rojeces. Efecto buena cara natural sin irritar, sustituto del maquillaje para pieles delicadas.", badge: null },
  { id: 173, lab: "Skin Clinic", name: "Rosanic Cream", category: "Hidratación", price: 31.0, img: img003, desc: "Crema hidronutritiva para pieles sensibles, rosácea y cuperosis (50 ml). Con 16 principios activos: Ruscus, Ginkgo, Mirtilo, aloe vera, caléndula y Microsilver BG™. Calma rojeces y refuerza la barrera vascular y cutánea.", badge: null },
  { id: 59, lab: "Skin Clinic", name: "Crema Recuperadora", category: "Hidratación", price: 17.5, img: img004, desc: "Crema regeneradora e intensiva para la recuperación dérmica post-procedimiento (50 ml). Con aloe vera, caléndula, regaliz, alfa-bisabolol y aceites de almendras, aguacate y trigo. Calma irritaciones, repara y regenera. Apta para pieles atópicas.", badge: null },
  { id: 58, lab: "Skin Clinic", name: "Crema Hidronutritiva Facial", category: "Hidratación", price: 27.8, img: img005, desc: "Crema hidratante y nutritiva de rápida absorción para pieles normales, secas, sensibles o atópicas (50 ml). Con aceite de trigo, aguacate, almendras, aloe vera, colágeno y vitamina E. Hidratación continua 12 horas sin efecto graso.", badge: null },
  { id: 57, lab: "Skin Clinic", name: "Coralip — Bálsamo Labial", category: "Antiedad", price: 16.0, img: img006, desc: "Bálsamo nutritivo y mascarilla nocturna para labios y zona peribucal (15 ml). Con Fillederm™, Gatuline®, ácido hialurónico, rosa mosqueta y manteca de karité. Suaviza líneas finas, mejora el contorno labial y revitaliza.", badge: null },
  { id: 56, lab: "Skin Clinic", name: "Proteo C", category: "Antiedad", price: 31.0, img: img007, desc: "Sérum antioxidante con efecto lifting para rostro (30 ml). Con vitamina C estable, DMAE, Phytoproteoglycanos® y Ginkgo Biloba. Reduce arrugas, define el contorno, aporta luminosidad inmediata y mejora la microcirculación.", badge: null },
  { id: 55, lab: "Skin Clinic", name: "DMAE Flash Cream", category: "Antiedad", price: 31.9, img: img008, desc: "Crema lifting de efecto inmediato para rostro (50 ml). Con DMAE, aceite de emú y silicio orgánico. Tonifica, reafirma y alisa arrugas al instante. Ideal como tratamiento flash antes de eventos o uso diario.", badge: "Nuevo" },
  { id: 54, lab: "Skin Clinic", name: "Crema DMAE Filtro Solar", category: ["Antiedad", "Hidratación", "Fotoprotección"], price: 29.9, img: img009, desc: "Crema reafirmante con SPF30, DMAE y vitamina C (50 ml). Efecto lifting inmediato que dura hasta 12 horas. Aporta firmeza, luminosidad e hidratación. Ideal como base de maquillaje o complemento diario en rostro, cuello y escote.", badge: null },
  { id: 53, lab: "Skin Clinic", name: "Ferulast", category: "Antiedad", price: 53.0, img: img010, desc: "Sérum antioxidante, antiaging y recuperador para todo tipo de piel (30 ml). Con ácido ferúlico, astaxantina, ácido hialurónico, vitamina C y E. Neutraliza radicales libres, refuerza la barrera dérmica, mejora la textura y suaviza líneas de expresión.", badge: null },
  { id: 52, lab: "Skin Clinic", name: "Crema Cuello y Escote", category: ["Antiedad", "Corporal"], price: 32.0, img: img011, desc: "Crema reafirmante y antiarrugas especializada para cuello y escote (50 ml). Con polipéptidos bioactivos, isoflavonas de soja, Lactokine® y extracto de regaliz. Redensifica, alisa arrugas y aporta hidratación duradera de rápida absorción.", badge: null },
  { id: 51, lab: "Skin Clinic", name: "Crema Reafirmante Corporal", category: "Corporal", price: 33.0, img: img012, desc: "Crema reafirmante corporal con efecto lifting (500 ml). Con colágeno, DMAE, elastina, centella asiática, pantenol y aceite de almendras. Previene y trata la flacidez en brazos, abdomen, glúteos y muslos. Ideal tras pérdida de peso o embarazo.", badge: null },
  { id: 50, lab: "Skin Clinic", name: "Jabón Íntimo", category: "Limpieza", price: 14.2, img: img013, desc: "Jabón para la higiene íntima diaria (300 ml). Con glicerol, manzanilla y cetrimide. Limpieza eficaz que respeta el pH natural de la zona íntima. Acción desodorante suave, sin irritación. Apto para pieles delicadas.", badge: null },
  { id: 49, lab: "Skin Clinic", name: "Melanyc Daily", category: "Manchas", price: 51.0, img: img014, desc: "Crema despigmentante de uso diario para mantener resultados tras un protocolo despigmentante (50 ml). Con ácido kójico, arbutina, Hexyl Resorcinol, nicotinamida y Chromabright®. Inhibe nuevas manchas, atenúa las existentes y suaviza imperfecciones. Apta para pieles sensibles.", badge: null },
  { id: 48, lab: "Skin Clinic", name: "Melanyc", category: "Manchas", price: 56.5, img: img015, desc: "Crema despigmentante intensiva de noche para manchas faciales y corporales, melasma (50 ml). Con ácido kójico, glicólico, arbutina, vitamina C, nicotinamida y Chromabright®. Aclara manchas, inhibe la melanina y unifica el tono.", badge: null },
  { id: 47, lab: "Skin Clinic", name: "Crema M", category: ["Manchas", "Fotoprotección"], price: 38.5, img: img016, desc: "Emulsión fluida despigmentante con SPF para prevenir manchas (50 ml). Con Lactokine®, isoflavonas de soja, péptidos bioactivos y aloe vera. Reduce la síntesis de melanina, hidrata y funciona como base matificadora. Ideal tras peelings y láser.", badge: null },
  { id: 46, lab: "Skin Clinic", name: "Eye-Tense", category: "Antiedad", price: 27.0, img: img017, desc: "Contorno de ojos cremigel descongestionante, antifatiga y antiojeras (15 ml). Con cafeína, jengibre, pepino, hesperidina y manteca de moringa. Mejora la circulación, reduce bolsas y ojeras y revitaliza la mirada. Apto para pieles sensibles.", badge: null },
  { id: 45, lab: "Skin Clinic", name: "Melanyc Eyes", category: ["Antiedad", "Manchas"], price: 33.0, img: img018, desc: "Crema contorno de ojos antimanchas y anti-ojeras (15 ml). Con Chromabright®, arbutina, ácido tranexámico, nicotinamida y extracto de regaliz. Reduce manchas oscuras, mejora la microcirculación y unifica el tono periocular.", badge: null },
  { id: 44, lab: "Skin Clinic", name: "Emulsión Contorno de Ojos", category: "Antiedad", price: 29.5, img: img019, desc: "Crema periocular de alto rendimiento para arrugas, bolsas y ojeras (15 ml). Con Matrixyl®, Argireline®, Eyeseryl®, colágeno y ácido hialurónico. Efecto lifting visible, descongestionante y drenante. Apta para uso día y noche.", badge: null },
  { id: 43, lab: "Skin Clinic", name: "Glicosyl", category: "Manchas", price: 30.95, img: img020, desc: "Gel para tratar el acné leve o moderado en pieles grasas (50 ml). Con ácidos glicólico, salicílico y azelaico, hamamelis y manzanilla. Acción astringente, antiséptica y microexfoliante. Regula la microbiota, atenúa cicatrices y mejora la textura.", badge: null },
  { id: 42, lab: "Skin Clinic", name: "Vita-C8 Cream", category: ["Antiedad", "Manchas"], price: 36.75, img: img021, desc: "Crema noche iluminadora con vitamina C estable al 8% para pieles mixtas, grasas y con tendencia acnéica (50 ml). Con aceite de jojoba y moringa. Despigmenta, seborregula, unifica el tono y estimula el colágeno.", badge: null },
  { id: 41, lab: "Skin Clinic", name: "Zalyc Sérum", category: ["Antiedad", "Manchas"], price: 32.0, img: img022, desc: "Sérum antiaging y seborregulador para pieles mixtas, grasas y con tendencia acnéica (30 ml). Con ácido salicílico, ácido azelaico y niacinamida. Limpia el poro, previene su obstrucción, reduce brillos e imperfecciones y trata manchas de acné.", badge: null },
  { id: 40, lab: "Skin Clinic", name: "Vita-C6 Cream", category: ["Antiedad", "Manchas"], price: 29.5, img: img023, desc: "Crema noche con vitamina C estable al 6% para pieles normales, mixtas y desvitalizadas. Con aceite de jojoba y lípidos de moringa. Redensifica la dermis, aporta luminosidad, estimula la auto-hidratación y combate los primeros signos del envejecimiento.", badge: null },
  { id: 39, lab: "Skin Clinic", name: "Regulacné", category: "Manchas", price: 58.8, img: img024, desc: "Crema noche para pieles con acné activo y exceso de sebo. Con niacinamida, ácido glicólico, vitamina C, arbutina y Chromabright®. Regula el sebo, atenúa cicatrices, limpia poros en profundidad y mejora la textura y luminosidad.", badge: null },
  { id: 38, lab: "Skin Clinic", name: "Retiplus — Crema de Noche con Retinal", category: "Antiedad", price: 51.5, img: img025, desc: "Crema noche de alto rendimiento antiedad con retinol de alta potencia y 10 activos sinérgicos. Con vitamina C, retinal encapsulado, ceramidas, Ectoína y Gatuline® In-Tense. Mejora firmeza, elasticidad y luminosidad con uso progresivo nocturno.", badge: null },
  { id: 37, lab: "Skin Clinic", name: "Crema de Manos Cuidado Intensivo", category: "Hidratación", price: 7.9, img: img026, desc: "Crema de manos hidratante intensiva de rápida absorción. Con urea, aloe vera, avena, aceite de jojoba, pantenol, manteca de karité y alantoína. Repara, calma y nutre manos secas, deshidratadas o dañadas.", badge: null },
  { id: 36, lab: "Skin Clinic", name: "Activ-Plus Noche", category: "Antiedad", price: 40.5, img: img027, desc: "Crema noche antiarrugas intensiva para pieles normales y secas. Con retinol, Matrixyl 3000®, ceramidas, proteoglicanos, isoflavonas de soja y vitamina E. Regenera la dermis, redensifica arrugas y mejora la firmeza con el uso continuado.", badge: null },
  { id: 35, lab: "Skin Clinic", name: "Activ-Plus Día", category: ["Antiedad", "Hidratación"], price: 40.4, img: img028, desc: "Crema día antiarrugas intensiva para pieles normales, secas y muy secas. Con Coenzima Q-10, Matrixyl 3000®, isoflavonas de soja, aloe vera y vitamina E. Combate el estrés oxidativo, reduce arrugas y mejora la textura desde la primera semana.", badge: null },
  { id: 34, lab: "Skin Clinic", name: "Mattisyl", category: ["Antiedad", "Hidratación"], price: 35.2, img: img029, desc: "Crema día matificante y antiaging oil-free para pieles mixtas (50 ml). Con Argireline®, Ectoin®, Revinage® y Mattispheres. Regula el sebo, reduce arrugas, aporta firmeza y protege frente a la luz azul.", badge: null },
  { id: 33, lab: "Skin Clinic", name: "Redensity Filler Cream", category: ["Antiedad", "Hidratación"], price: 46.0, img: img030, desc: "Crema día y noche redensificante para pieles maduras con flacidez. Con Gatuline® In-Tense, Matrixyl Synthe'6™ y ácido hialurónico. Estimula la firmeza, remodela el óvalo facial, suaviza arrugas y aporta volumen e hidronutrición intensiva.", badge: null },
  { id: 32, lab: "Skin Clinic", name: "Nutrisyl Oil-Free", category: ["Hidratación", "Antiedad"], price: 31.5, img: img031, desc: "Crema regeneradora diaria oil-free para pieles mixtas y grasas. Con Argireline®, ácido glicólico tamponado, aloe vera, péptidos bioactivos y filtro solar. Nutre sin grasa, combate arrugas, regula el sebo y mejora la textura.", badge: null },
  { id: 31, lab: "Skin Clinic", name: "Hidronutritiva 30 — Fotoprotección", category: "Fotoprotección", price: 27.8, img: img032, desc: "Crema hidronutritiva SPF30 para pieles normales o secas (50 ml). Con aceite de trigo, aguacate, almendras, aloe vera, colágeno y vitamina E. Restablece el equilibrio hídrico, aporta suavidad, elasticidad y confort, con protección solar integrada.", badge: null },
  { id: 30, lab: "Skin Clinic", name: "Hidronutritiva 30 — Hidratación", category: "Hidratación", price: 27.8, img: img033, desc: "Crema hidronutritiva SPF30 para pieles normales o secas (50 ml). Con aceite de trigo, aguacate, almendras, aloe vera, colágeno y vitamina E. Restablece el equilibrio hídrico, aporta suavidad, elasticidad y confort, con protección solar integrada.", badge: null },
  { id: 29, lab: "AllSkin Med", name: "Gel Crema Matificante AllSkin Med", category: "Hidratación", price: 65.0, img: img034, desc: "Fluido ligero matificante para pieles grasas con imperfecciones (50 ml). Con Retinsphere®, ácido hialurónico, zinc, niacinamida, ácido tranexámico y ácido azelaico. Hidrata, controla la pigmentación y regula el sebo. Apto para pieles sensibles y con tendencia acneica.", badge: null },
  { id: 28, lab: "AllSkin Med", name: "Contorno de Ojos Reafirmante AllSkin Med", category: "Antiedad", price: 43.0, img: img035, desc: "Gel ligero reafirmante para el contorno de ojos (15 ml). Con tecnología SCA® PRO rica en factores de crecimiento, péptidos tensores y pigmentos iluminadores. Reduce bolsas, ojeras, arrugas y mejora la firmeza.", badge: null },
  { id: 27, lab: "AllSkin Med", name: "Retinol Pigment Control — High", category: "Antiedad", price: 135.0, img: img036, desc: "Emulsión antiedad despigmentante con retinoides y antioxidantes (50 ml). Con Retinduo® (Retinol + Retinal), ácido tranexámico, niacinamida y complejos hidratantes. Reduce manchas, unifica el tono, ilumina y mejora las arrugas. Potencia retinol: Alta.", badge: null },
  { id: 26, lab: "AllSkin Med", name: "Retinol Pigment Control — Medium", category: "Antiedad", price: 115.0, img: img037, desc: "Emulsión antiedad despigmentante con retinoides y antioxidantes (50 ml). Con Retinduo® (Retinol + Retinal), ácido tranexámico, niacinamida y complejos hidratantes. Reduce manchas, unifica el tono, ilumina y mejora las arrugas. Potencia retinol: Media.", badge: null },
  { id: 24, lab: "AllSkin Med", name: "AllSkin Med Hair Cápsulas", category: "Suplementos", price: 39.0, img: img038, desc: "Complemento alimenticio para el cuidado del cabello débil y en fases de caída capilar (60 cápsulas). Con L-Cistina, vitaminas del grupo B, biotina, zinc, cobre y selenio. Sin gluten ni lactosa.", badge: null },
  { id: 23, lab: "AllSkin Med", name: "AllSkin Med Pigmentation Cápsulas", category: "Suplementos", price: 48.5, img: img039, desc: "Complemento alimenticio para prevenir, corregir y controlar manchas solares y signos del envejecimiento (60 cápsulas). Con Fernblock, vitamina C, extracto de granada y niacinamida. Repara el ADN, estimula colágeno y elastina y reduce radicales libres en un 50%.", badge: null },
  { id: 22, lab: "AllSkin Med", name: "Mineral Color SPF50+ — Tono Bronze", category: "Fotoprotección", price: 42.0, img: img040, desc: "Protector solar 100% mineral SPF50+ con cobertura de maquillaje (50 ml). Tono Bronze — ideal para pieles morenas. Unifica el tono, oculta imperfecciones y protege frente a UVB, UVA, IR-A y Visible.", badge: null },
  { id: 21, lab: "AllSkin Med", name: "Mineral Color SPF50+ — Tono Beige", category: "Fotoprotección", price: 42.0, img: img041, desc: "Protector solar 100% mineral SPF50+ con cobertura de maquillaje (50 ml). Tono Beige — ideal para pieles claras. Unifica el tono, oculta imperfecciones y protege frente a UVB, UVA, IR-A y Visible.", badge: null },
  { id: 20, lab: "AllSkin Med", name: "Fluido Mineral SPF50 AllSkin Med", category: "Fotoprotección", price: 39.0, img: img042, desc: "Protector solar 100% mineral SPF50 (50 ml). Especialmente indicado para pieles sensibles, intolerantes y tras procedimientos dermoestéticos. Cobertura UVB, UVA, IR-A y Visible. Textura ultraligera con activos antioxidantes y reparadores.", badge: "Recomendado" },
  { id: 19, lab: "Skin Clinic", name: "Syl 100 SPF50+ Color", category: ["Fotoprotección", "Hidratación"], price: 24.65, img: img043, desc: "Crema de alta protección solar con color SPF50+ (50 ml / 200 ml). Con ácido hialurónico y colágeno natural. Textura oil-free aterciopelada con ligero tono de color que unifica la piel y suaviza imperfecciones. Protege del fotoenvejecimiento con hidratación duradera.", badge: null },
  { id: 18, lab: "Skin Clinic", name: "Syl 100 SPF50+", category: ["Fotoprotección", "Hidratación"], price: 24.65, img: img044, desc: "Crema de alta protección solar diaria (50 ml). Con ácido hialurónico y colágeno natural. Textura oil-free aterciopelada con ligero tono de color que unifica la piel. Protege del fotoenvejecimiento manteniendo hidratación y elasticidad.", badge: null },
  { id: 17, lab: "Skin Clinic", name: "Syl 100 Sun Lux SPF50+ — 50 ml", category: ["Fotoprotección", "Hidratación"], price: 25.2, img: img045, desc: "Protección solar máxima oil-free resistente al agua (50 ml). Cobertura espectro completo UV con filtros orgánicos e inorgánicos. Acabado mate y sedoso. Concepto urban anti-aging para uso diario. Apta para pieles mixtas y grasas.", badge: "Recomendado" },
  { id: 170, lab: "Skin Clinic", name: "Syl 100 Sun Lux SPF50+ — 150 ml", category: ["Fotoprotección", "Hidratación"], price: 43.0, img: img046, desc: "Protección solar máxima oil-free resistente al agua (150 ml). Cobertura espectro completo UV con filtros orgánicos e inorgánicos. Acabado mate y sedoso. Concepto urban anti-aging para uso diario. Apta para pieles mixtas y grasas.", badge: null },
  { id: 5, lab: "Skin Clinic", name: "Melanyc Sérum", category: "Manchas", price: 38.3, emoji: "✨", img: img047, desc: "Sérum despigmentante y antiaging para manchas y melasma (30 ml). Con Hexyl-Resorcinol, arbutina, ácido tranexámico, ácido ferúlico y niacinamida. Aclara manchas, previene su reaparición y aporta luminosidad sin comprometer la barrera dérmica.", badge: null },
  { id: 15, lab: "Skin Clinic", name: "Sérum Reparador Capilar", category: "Capilar", price: 19.5, img: img048, desc: "Sérum reparador desenredante para cabello seco, castigado y puntas abiertas (50 ml). Con macromoléculas de silicona pura. Aporta brillo intenso, suavidad sedosa y protección frente al daño externo. Apto para cabello húmedo o seco.", badge: null },
  { id: 14, lab: "Skin Clinic", name: "Champú Antigrasa", category: "Capilar", price: 18.5, img: img049, desc: "Champú seborregulador para cabellos grasos (300 ml). Con sabal, ortiga blanca, piroctona olamina y bioazufre. Regula la secreción sebácea, aporta volumen y brillo sin dejar residuos.", badge: null },
  { id: 13, lab: "Skin Clinic", name: "Champú Anticaída", category: "Capilar", price: 16.8, img: img050, desc: "Champú fortificante anticaída para higiene diaria (300 ml). Con colágeno, pantenol, cola de caballo, ginseng, vitamina B6 y quinina. Estimula el crecimiento capilar y mejora la elasticidad de la fibra. Ideal como complemento a tratamientos específicos anticaída.", badge: null },
  { id: 12, lab: "Skin Clinic", name: "Champú Anticaspa", category: "Capilar", price: 18.5, img: img051, desc: "Champú anticaspa para caspa seca, grasa y dermatitis seborreica (300 ml). Con bioazufre, ácido glicólico, romero, enebro y pantenol. Regula la secreción sebácea y restaura el equilibrio del cuero cabelludo.", badge: null },
  { id: 11, lab: "Skin Clinic", name: "Gel Scrub-Sílice", category: "Exfoliación", price: 15.2, img: img052, desc: "Exfoliante físico profesional para todo tipo de piel excepto las más sensibles (60 ml). Con nanocristales de calcio que eliminan impurezas y células muertas, mejoran la textura dérmica y preparan la piel para una mejor absorción de los tratamientos posteriores.", badge: null },
  { id: 16, lab: "Skin Clinic", name: "Jabón Crema Aloe-Avena", category: ["Limpieza", "Corporal"], price: 23.0, img: img053, desc: "Jabón corporal cremoso para pieles delicadas, sensibles o atópicas, apto para piel infantil (800 ml). Con aloe vera, avena, aceite de almendras y manzanilla. Limpia e hidrata simultáneamente sin resecar.", badge: null },
  { id: 10, lab: "Skin Clinic", name: "Jabón Limpiador Facial", category: "Limpieza", price: 15.75, img: img054, desc: "Jabón limpiador para pieles mixtas, grasas o con tendencia acnéica (250 ml). Con avena, manzanilla, aloe vera y glicerol. Limpieza profunda que emulsiona maquillaje e impurezas sin resecar.", badge: null },
  { id: 9, lab: "Skin Clinic", name: "Foam Cleanser", category: "Limpieza", price: 17.5, img: img055, desc: "Espuma limpiadora para pieles normales, mixtas y grasas (150 ml). Con ácido glicólico, avena y manzanilla. Elimina impurezas y exceso de sebo con efecto matificante sin resecar.", badge: null },
  { id: 60, lab: "Skin Clinic", name: "Amelis Day", category: ["Manchas", "Fotoprotección"], price: 55.0, img: "data:image/png;base64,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", desc: "Crema despigmentante antiaging con SPF 30 (50 ml). Con hexyl resorcinol, vitamina E, aceite de jojoba y bifidobacterias. Reduce manchas, unifica el tono, protege del envejecimiento y aporta hidratación y luminosidad durante el día.", badge: null },
  { id: 61, lab: "Skin Clinic", name: "Amelis Night", category: ["Manchas"], price: 58.0, img: "data:image/png;base64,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", desc: "Crema despigmentante de noche (50 ml). Con ácido glicólico, ácido kójico, arbutina y Chromabright®. Inhibe la formación de melanina, reduce manchas existentes, unifica el tono y renueva la piel durante el descanso.", badge: null },
  { id: 62, lab: "Skin Clinic", name: "Sensitive Cleanser", category: "Limpieza", price: 19.95, img: "data:image/png;base64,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", desc: "Jabón crema limpiador para pieles secas y sensibles. Con aceite de almendras, avena, aloe vera y manzanilla. Limpieza ultrasuave que respeta la barrera cutánea, calma la irritación e hidrata sin resecar.", badge: null },
  { id: 63, lab: "Skin Clinic", name: "Volumi-Look Lash & Brow Sérum", category: "Antiedad", price: 39.5, img: "data:image/png;base64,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", desc: "Sérum acondicionador de cejas y pestañas (6 ml). Con ácido hialurónico, biotina, péptidos, Follicusan™, Capixyl™ y Widelash™. Fortalece, densifica y estimula el crecimiento. Uso diario mañana y noche para una mirada más expresiva y revitalizada.", badge: null },
]
const categories = ["Todos", "Antiedad", "Fotoprotección", "Hidratación", "Manchas", "Limpieza", "Exfoliación", "Capilar", "Suplementos", "Corporal"];

const ServiceIcon = ({ type }) => {
  const s = { width: 38, height: 38, fill: "none", stroke: BLUE, strokeWidth: 1.2, strokeLinecap: "round", strokeLinejoin: "round" };
  if (type === "derm") return <svg viewBox="0 0 24 24" style={s}><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12"/></svg>;
  if (type === "hair") return <svg viewBox="0 0 24 24" style={s}><path d="M12 2C8 2 5 5 5 9c0 2.5 1.2 4.7 3 6.1V20a1 1 0 001 1h6a1 1 0 001-1v-4.9c1.8-1.4 3-3.6 3-6.1 0-4-3-7-7-7z"/><path d="M9 9h.01M15 9h.01M9.5 13.5s1 1.5 2.5 1.5 2.5-1.5 2.5-1.5"/></svg>;
  if (type === "estet") return <svg viewBox="0 0 24 24" style={s}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>;
  if (type === "prev") return <svg viewBox="0 0 24 24" style={s}><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35M11 8v6M8 11h6"/></svg>;
  if (type === "cosm") return <svg viewBox="0 0 24 24" style={s}><path d="M9 2h6l1 7H8L9 2z"/><path d="M8 9c0 5 1 9 4 11s4-6 4-11"/><path d="M7 9h10"/></svg>;
  return null;
};

function useInView(ref) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return visible;
}

function AnimatedSection({ children, style }) {
  const ref = useRef(null);
  const visible = useInView(ref);
  return <div ref={ref} className={"fade-in" + (visible ? " visible" : "")} style={style}>{children}</div>;
}

const navMap = { "Inicio": "inicio", "Servicios": "servicios", "Tienda": "tienda", "Consulta Online": "consulta-online", "Sobre nosotros": "sobre-nosotros", "Contacto": "contacto" };

export default function RocheClinic() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [addedId, setAddedId] = useState(null);
  const [zoomedImg, setZoomedImg] = useState(null);
  const [consultaForm, setConsultaForm] = useState({ nombre: "", telefono: "", email: "", motivo: "" });
  const [consultaSent, setConsultaSent] = useState(false);
  const [showConditions, setShowConditions] = useState(false);
  const [expandedDoctor, setExpandedDoctor] = useState("elena");
  const [expandedService, setExpandedService] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const scrollTo = (label) => {
    document.getElementById(navMap[label])?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };
  const navLinks = ["Inicio", "Servicios", "Tienda", "Consulta Online", "Sobre nosotros", "Contacto"];

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1200);
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));
  const updateQty = (id, delta) => setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i));
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartHasConsultar = cart.some(i => i.lab === "Skin Clinic");
  const cartVisibleTotal = cart.filter(i => i.lab !== "Skin Clinic").reduce((s, i) => s + i.price * i.qty, 0);
  const cartAllConsultar = cart.length > 0 && cart.every(i => i.lab === "Skin Clinic");
  const filteredProducts = activeCategory === "Todos" ? products : products.filter(p => Array.isArray(p.category) ? p.category.includes(activeCategory) : p.category === activeCategory);

  const cor = { fontFamily: "'Cormorant Garamond', serif" };
  const lat = { fontFamily: "'Lato', sans-serif" };

  return (
    <>
      <style>{fonts}</style>

      {/* ZOOM */}
      {zoomedImg && (
        <div onClick={() => setZoomedImg(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 300, display: "flex", alignItems: "center", justifyContent: "center", cursor: "zoom-out" }}>
          <img src={zoomedImg} alt="Producto" style={{ maxWidth: "88vw", maxHeight: "88vh", objectFit: "contain" }} />
          <button onClick={() => setZoomedImg(null)} style={{ position: "absolute", top: 20, right: 28, background: "none", border: "none", color: WHITE, fontSize: 32, cursor: "pointer" }}>×</button>
        </div>
      )}

      {/* CART */}
      {cartOpen && (
        <>
          <div className="cart-overlay" onClick={() => setCartOpen(false)} />
          <div className="cart-panel">
            <div style={{ padding: "1.8rem 2rem", borderBottom: "1px solid " + BORDERGREY, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ ...cor, fontSize: 24, fontWeight: 400, color: DARKGREY }}>Tu cesta</div>
              <button onClick={() => setCartOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 24, color: TEXTGREY }}>×</button>
            </div>
            <div style={{ flex: 1, overflowY: "auto", padding: "1.5rem 2rem" }}>
              {cart.length === 0 ? (
                <div style={{ textAlign: "center", padding: "4rem 1rem" }}>
                  <div style={{ fontSize: 36, marginBottom: "1rem", opacity: 0.3 }}>🛒</div>
                  <div style={{ ...cor, fontSize: 20, color: DARKGREY, marginBottom: "0.5rem" }}>Tu cesta está vacía</div>
                  <p style={{ ...lat, fontSize: 13, color: TEXTGREY, fontWeight: 300 }}>Añade productos de nuestra tienda</p>
                </div>
              ) : cart.map(item => (
                <div key={item.id} style={{ display: "flex", gap: 14, marginBottom: "1.2rem", paddingBottom: "1.2rem", borderBottom: "1px solid " + BEIGE }}>
                  <div style={{ width: 56, height: 56, background: BEIGE, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>{item.emoji}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ ...lat, fontSize: 13, fontWeight: 400, color: DARKGREY, marginBottom: 4 }}>{item.name}</div>
                    <div style={{ ...lat, fontSize: 13, color: BLUE }}>{item.lab === "Skin Clinic" ? "Consultar" : item.price + "€"}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}>
                      <button onClick={() => updateQty(item.id, -1)} style={{ width: 22, height: 22, background: BEIGE, border: "none", cursor: "pointer", fontSize: 13 }}>−</button>
                      <span style={{ ...lat, fontSize: 13, color: DARKGREY, minWidth: 16, textAlign: "center" }}>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, 1)} style={{ width: 22, height: 22, background: BEIGE, border: "none", cursor: "pointer", fontSize: 13 }}>+</button>
                    </div>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} style={{ background: "none", border: "none", cursor: "pointer", color: TEXTGREY, fontSize: 16 }}>×</button>
                </div>
              ))}
            </div>
            {cart.length > 0 && (
              <div style={{ padding: "1.5rem 2rem", borderTop: "1px solid " + BORDERGREY }}>
                <div style={{ marginBottom: "1.2rem" }}>
                  {cartAllConsultar ? (
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ ...lat, fontSize: 13, color: TEXTGREY, fontWeight: 300 }}>Total</span>
                      <span style={{ ...cor, fontSize: 20, color: DARKGREY }}>Consultar</span>
                    </div>
                  ) : (
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ ...lat, fontSize: 13, color: TEXTGREY, fontWeight: 300 }}>{cartHasConsultar ? "Subtotal" : "Total"}</span>
                      <span style={{ ...cor, fontSize: 24, color: DARKGREY }}>{cartVisibleTotal.toFixed(2)}€</span>
                    </div>
                  )}
                  {cartHasConsultar && (
                    <div style={{ ...lat, fontSize: 11, color: TEXTGREY, marginTop: 6, fontStyle: "italic" }}>
                      + artículo(s) a consultar — precio final por WhatsApp
                    </div>
                  )}
                </div>
                <button onClick={() => {
                    const items = cart.map(i => `• ${i.name} x${i.qty}`).join('%0A');
                    const msg = `Hola, me gustaría realizar el siguiente pedido:%0A%0A${items}%0A%0APor favor, indíquenme el precio total y cómo proceder con el pago. ¡Gracias!`;
                    window.open(`https://wa.me/34647528201?text=${msg}`, '_blank');
                  }}
                  style={{ ...lat, width: "100%", padding: "13px", background: "#25D366", color: WHITE, border: "none", cursor: "pointer", fontWeight: 400, fontSize: 11, letterSpacing: 2, textTransform: "uppercase", marginBottom: 8, transition: "background 0.2s", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}
                  onMouseEnter={e => e.currentTarget.style.background = "#1ebe5d"}
                  onMouseLeave={e => e.currentTarget.style.background = "#25D366"}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                  Pedir por WhatsApp
                </button>
                <button onClick={() => setCartOpen(false)} style={{ ...lat, width: "100%", padding: "10px", background: "transparent", color: TEXTGREY, border: "1px solid " + BORDERGREY, cursor: "pointer", fontSize: 11, letterSpacing: 1, textTransform: "uppercase" }}>
                  Seguir comprando
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {/* TOP INFO BAR */}
      {!isMobile && (
        <div style={{ background: BLUE, padding: "10px 2.5rem" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", justifyContent: "center", gap: "3rem", flexWrap: "wrap" }}>
            {[["📞", "647 528 201 / 960 914 274"], ["✉️", "clinicaroche@gmail.com"], ["📷", "@rocheclinic"]].map(([icon, text]) => (
              <span key={text} style={{ ...lat, fontSize: 11, color: "rgba(255,255,255,0.9)", letterSpacing: 1.5, textTransform: "uppercase", fontWeight: 300, display: "flex", alignItems: "center", gap: 7 }}>
                <span style={{ opacity: 0.7 }}>{icon}</span>{text}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="mobile-menu">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2.5rem" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ ...cor, fontSize: 22, fontWeight: 500, color: DARKGREY }}>Roche</span>
                <span style={{ width: 5, height: 5, borderRadius: "50%", background: BLUE }} />
                <span style={{ ...cor, fontSize: 22, fontWeight: 500, color: DARKGREY }}>clinic</span>
              </div>
            </div>
            <button onClick={() => setMenuOpen(false)} style={{ background: "none", border: "none", fontSize: 28, cursor: "pointer", color: DARKGREY }}>×</button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {navLinks.map(link => (
              <button key={link} onClick={() => scrollTo(link)}
                style={{ ...lat, background: "none", border: "none", borderBottom: "1px solid " + BORDERGREY, cursor: "pointer", color: DARKGREY, fontSize: 15, fontWeight: 400, letterSpacing: 1, textTransform: "uppercase", padding: "1.2rem 0", textAlign: "left" }}>
                {link}
              </button>
            ))}
          </div>
          <div style={{ marginTop: "2rem", display: "flex", flexDirection: "column", gap: 10 }}>
            <a href="tel:647528201" style={{ ...lat, fontSize: 14, color: TEXTGREY, textDecoration: "none", display: "flex", gap: 10, alignItems: "center" }}><span>📞</span>647 528 201 / 960 914 274</a>
            <a href="mailto:clinicaroche@gmail.com" style={{ ...lat, fontSize: 14, color: TEXTGREY, textDecoration: "none", display: "flex", gap: 10, alignItems: "center" }}><span>✉️</span>clinicaroche@gmail.com</a>
          </div>
        </div>
      )}

      {/* NAV */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, background: WHITE, borderBottom: "1px solid " + BORDERGREY, padding: isMobile ? "0 1.2rem" : "0 2.5rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: isMobile ? 60 : 72 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ ...cor, fontSize: isMobile ? 20 : 24, fontWeight: 500, color: DARKGREY, letterSpacing: 0.5 }}>Roche</span>
              <span style={{ width: 5, height: 5, borderRadius: "50%", background: BLUE, flexShrink: 0 }} />
              <span style={{ ...cor, fontSize: isMobile ? 20 : 24, fontWeight: 500, color: DARKGREY, letterSpacing: 0.5 }}>clinic</span>
            </div>
            {!isMobile && <div style={{ ...lat, fontSize: 8, letterSpacing: 3, color: TEXTGREY, textTransform: "uppercase", fontWeight: 300, marginTop: 2 }}>Especialistas en tu piel</div>}
          </div>

          {isMobile ? (
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <button onClick={() => setCartOpen(true)}
                style={{ background: "none", border: "1px solid " + BORDERGREY, cursor: "pointer", color: TEXTGREY, padding: "6px 12px", display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ fontSize: 14 }}>🛒</span>
                {cartCount > 0 && <span style={{ ...lat, fontSize: 11 }}>{cartCount}</span>}
              </button>
              <button onClick={() => setMenuOpen(true)}
                style={{ background: "none", border: "none", cursor: "pointer", color: DARKGREY, fontSize: 22, padding: "4px 0", lineHeight: 1 }}>
                ☰
              </button>
            </div>
          ) : (
            <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
              {navLinks.map(link => (
                <button key={link} onClick={() => scrollTo(link)}
                  style={{ ...lat, background: "none", border: "none", cursor: "pointer", color: TEXTGREY, fontSize: 11, fontWeight: 400, letterSpacing: 1.5, textTransform: "uppercase", transition: "color 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.color = BLUE}
                  onMouseLeave={e => e.currentTarget.style.color = TEXTGREY}>
                  {link}
                </button>
              ))}
              <button onClick={() => setCartOpen(true)}
                style={{ position: "relative", background: "none", border: "1px solid " + BORDERGREY, cursor: "pointer", color: TEXTGREY, padding: "7px 14px", display: "flex", alignItems: "center", gap: 6, transition: "all 0.2s" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = BLUE; e.currentTarget.style.color = BLUE; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = BORDERGREY; e.currentTarget.style.color = TEXTGREY; }}>
                <span style={{ fontSize: 14 }}>🛒</span>
                {cartCount > 0 && <span style={{ ...lat, fontSize: 11 }}>{cartCount}</span>}
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* HERO — fondo beige como CDI, texto centrado */}
      <section id="inicio" style={{ background: BEIGE, minHeight: "88vh", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
        {/* Subtle texture circles */}
        <div style={{ position: "absolute", top: "10%", right: "8%", width: 400, height: 400, borderRadius: "50%", background: "rgba(120,138,168,0.06)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "8%", left: "5%", width: 300, height: 300, borderRadius: "50%", background: "rgba(120,138,168,0.04)", pointerEvents: "none" }} />

        <div style={{ maxWidth: 800, margin: "0 auto", padding: isMobile ? "4rem 1.5rem" : "6rem 2.5rem", textAlign: "center", position: "relative" }}>
          <div style={{ ...lat, fontSize: 10, letterSpacing: 5, color: TEXTGREY, textTransform: "uppercase", fontWeight: 300, marginBottom: "2rem" }}>
            Bienvenidos a Roche Clinic
          </div>
          <h1 style={{ ...cor, fontSize: "clamp(3rem, 7vw, 6rem)", fontWeight: 300, color: NEAR_BLACK, lineHeight: 1.05, marginBottom: "2rem", fontStyle: "italic" }}>
            Tu piel y tu cabello,
nuestra ciencia.
          </h1>
          <p style={{ ...lat, fontSize: 16, color: TEXTGREY, lineHeight: 1.9, marginBottom: "1.5rem", fontWeight: 300, maxWidth: 560, margin: "0 auto 1.5rem" }}>
            Dermatología médica, trasplante capilar y medicina estética de la mano de la Dra. Elena Roche Gamón. Cuidado experto, trato personalizado.
          </p>
          <p style={{ ...lat, fontSize: 13, color: BLUE, letterSpacing: 2, textTransform: "uppercase", fontWeight: 400, marginBottom: "3rem", maxWidth: 560, margin: "0 auto 3rem" }}>
            Referentes en tricología y trasplante capilar en Valencia
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => scrollTo("Contacto")}
              style={{ ...lat, padding: "14px 40px", background: BLUE, color: WHITE, border: "none", cursor: "pointer", fontWeight: 400, fontSize: 11, letterSpacing: 2.5, textTransform: "uppercase", transition: "background 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.background = BLUE_DARK}
              onMouseLeave={e => e.currentTarget.style.background = BLUE}>
              Pedir cita
            </button>
            <button onClick={() => scrollTo("Consulta Online")}
              style={{ ...lat, padding: "14px 40px", background: BLUE, color: WHITE, border: "none", cursor: "pointer", fontWeight: 400, fontSize: 11, letterSpacing: 2.5, textTransform: "uppercase", transition: "background 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.background = BLUE_DARK}
              onMouseLeave={e => e.currentTarget.style.background = BLUE}>
              Consulta online
            </button>
            <button onClick={() => scrollTo("Tienda")}
              style={{ ...lat, padding: "14px 40px", background: BLUE, color: WHITE, border: "none", cursor: "pointer", fontWeight: 400, fontSize: 11, letterSpacing: 2.5, textTransform: "uppercase", transition: "background 0.2s" }}
              onMouseEnter={e => e.currentTarget.style.background = BLUE_DARK}
              onMouseLeave={e => e.currentTarget.style.background = BLUE}>
              Ver tienda
            </button>
          </div>
        </div>
      </section>

      {/* STATS */}
      <div style={{ background: WHITE, borderTop: "1px solid " + BORDERGREY, borderBottom: "1px solid " + BORDERGREY }}>
        <div className="stats-grid" style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", textAlign: "center" }}>
          {[["+ 25 años", "de experiencia"], ["+ 10.000", "pacientes atendidos"], ["3 especialidades", "en un solo centro"], ["+60 productos", "cosméticos médicos"]].map(([n, l], i) => (
            <div key={n} style={{ padding: "2rem 1rem", borderRight: i < 3 ? "1px solid " + BORDERGREY : "none" }}>
              <div style={{ ...cor, fontSize: 30, fontWeight: 400, color: BLUE }}>{n}</div>
              <div style={{ ...lat, fontSize: 10, color: TEXTGREY, letterSpacing: 2, textTransform: "uppercase", marginTop: 6, fontWeight: 300 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* SERVICIOS */}
      <section id="servicios" style={{ padding: isMobile ? "4rem 1.2rem" : "7rem 2.5rem", background: BEIGE }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <AnimatedSection>
            <div style={{ textAlign: "center", marginBottom: "4.5rem" }}>
              <div style={{ ...lat, fontSize: 10, letterSpacing: 4, color: TEXTGREY, textTransform: "uppercase", fontWeight: 300, marginBottom: "1.2rem" }}>Lo que hacemos</div>
              <h2 style={{ ...cor, fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 300, color: NEAR_BLACK, lineHeight: 1.2, fontStyle: "italic" }}>Nuestros servicios</h2>
            </div>
          </AnimatedSection>
          <div className="services-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 1, background: BORDERGREY }}>
            {services.map((s, i) => (
              <AnimatedSection key={s.title} style={{ transitionDelay: i * 0.1 + "s" }}>
                <div style={{ background: BEIGE, padding: "3rem 2.5rem", height: "100%", transition: "background 0.3s" }}
                  onMouseEnter={e => e.currentTarget.style.background = WHITE}
                  onMouseLeave={e => e.currentTarget.style.background = BEIGE}>
                  <div style={{ marginBottom: "1.5rem" }}><ServiceIcon type={s.icon} /></div>
                  <h3 style={{ ...cor, fontSize: 21, fontWeight: 400, color: NEAR_BLACK, marginBottom: "1rem", lineHeight: 1.3 }}>{s.title}</h3>
                  <p style={{ ...lat, fontSize: 14, color: TEXTGREY, lineHeight: 1.9, fontWeight: 300 }}>{s.desc}</p>
                  {s.items && (
                    <div style={{ marginTop: "1.5rem" }}>
                      <button onClick={() => setExpandedService(expandedService === s.icon ? null : s.icon)}
                        style={{ ...lat, background: "none", border: "none", cursor: "pointer", color: BLUE, fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", display: "flex", alignItems: "center", gap: 8, padding: 0 }}>
                        {expandedService === s.icon ? "Ver menos ↑" : "Ver servicios ↓"}
                      </button>
                      {expandedService === s.icon && (
                        <div style={{ marginTop: "1.25rem", borderTop: "1px solid " + BORDERGREY, paddingTop: "1.25rem" }}>
                          {s.items.map((item, idx) => (
                            <div key={idx} style={{ display: "flex", gap: 12, marginBottom: "1rem", alignItems: "flex-start" }}>
                              <div style={{ width: 5, height: 5, borderRadius: "50%", background: BLUE, flexShrink: 0, marginTop: 6 }} />
                              <div>
                                <div style={{ ...lat, fontSize: 13, fontWeight: 700, color: DARKGREY }}>{item.title}</div>
                                {item.detail && <div style={{ ...lat, fontSize: 12, color: TEXTGREY, fontWeight: 300, marginTop: 2, lineHeight: 1.6 }}>{item.detail}</div>}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                  <div style={{ ...lat, marginTop: "1.5rem", color: BLUE, fontSize: 11, letterSpacing: 1.5, cursor: "pointer", textTransform: "uppercase", display: "flex", alignItems: "center", gap: 8 }} onClick={() => s.icon === "cosm" ? scrollTo("Tienda") : scrollTo("Contacto")}>
                    {s.icon === "cosm" ? "Ver tienda →" : "Consultar →"}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* TIENDA */}
      <section id="tienda" style={{ padding: isMobile ? "4rem 1.2rem" : "7rem 2.5rem", background: WHITE }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <AnimatedSection>
            <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
              <div style={{ ...lat, fontSize: 10, letterSpacing: 4, color: TEXTGREY, textTransform: "uppercase", fontWeight: 300, marginBottom: "1.2rem" }}>Cosmética médica</div>
              <h2 style={{ ...cor, fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 300, color: NEAR_BLACK, lineHeight: 1.2, fontStyle: "italic", marginBottom: "1rem" }}>Nuestra tienda</h2>
              <p style={{ ...lat, fontSize: 14, color: TEXTGREY, fontWeight: 300, maxWidth: 480, margin: "0 auto", lineHeight: 1.8 }}>
                Productos cosméticos seleccionados y avalados por la Dra. Roche Gamón para el cuidado diario de tu piel.
              </p>
            </div>
          </AnimatedSection>
          <AnimatedSection>
            <div className="cat-tabs" style={{ display: "flex", gap: 8, flexWrap: isMobile ? "nowrap" : "wrap", justifyContent: isMobile ? "flex-start" : "center", marginBottom: "3rem", overflowX: isMobile ? "auto" : "visible", paddingBottom: isMobile ? 8 : 0 }}>
              {categories.map(cat => (
                <button key={cat} onClick={() => setActiveCategory(cat)}
                  style={{ ...lat, padding: "7px 18px", border: "1px solid " + (activeCategory === cat ? BLUE : BORDERGREY), background: activeCategory === cat ? BLUE : "transparent", color: activeCategory === cat ? WHITE : TEXTGREY, fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", cursor: "pointer", transition: "all 0.2s", fontWeight: 300, flexShrink: 0 }}>
                  {cat}
                </button>
              ))}
            </div>
          </AnimatedSection>
          <div className="products-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20 }}>
            {filteredProducts.map((p, i) => (
              <AnimatedSection key={p.id} style={{ transitionDelay: i * 0.07 + "s" }}>
                <div style={{ background: WHITE, display: "flex", flexDirection: "column", height: "100%", border: "1px solid " + BORDERGREY, transition: "box-shadow 0.3s", position: "relative" }}
                  onMouseEnter={e => e.currentTarget.style.boxShadow = "0 8px 30px rgba(0,0,0,0.07)"}
                  onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
                  {p.badge && <div style={{ position: "absolute", top: 12, left: 12, background: BLUE, color: WHITE, fontSize: 9, fontWeight: 400, letterSpacing: 1.5, textTransform: "uppercase", padding: "3px 10px", ...lat }}>{p.badge}</div>}
                  <div style={{ background: WHITE, height: 200, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 52, overflow: "hidden", borderBottom: "1px solid " + BORDERGREY }}>
                    {p.img
                      ? <img src={p.img} alt={p.name} onDoubleClick={() => setZoomedImg(p.img)} style={{ width: "100%", height: "100%", objectFit: "contain", padding: "16px", cursor: "zoom-in" }} />
                      : p.emoji}
                  </div>
                  <div style={{ padding: "1.5rem", flex: 1, display: "flex", flexDirection: "column" }}>
                    <div style={{ ...lat, fontSize: 9, letterSpacing: 2.5, color: BLUE, textTransform: "uppercase", fontWeight: 400, marginBottom: 8 }}>{Array.isArray(p.category) ? p.category[0] : p.category}</div>
                    <h3 style={{ ...cor, fontSize: 19, fontWeight: 400, color: NEAR_BLACK, marginBottom: "0.75rem", lineHeight: 1.3 }}>{p.name}</h3>
                    <p style={{ ...lat, fontSize: 13, color: TEXTGREY, lineHeight: 1.8, fontWeight: 300, flex: 1 }}>{p.desc}</p>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "1.5rem" }}>
                      <span
                        onClick={p.lab === "Skin Clinic" ? () => addToCart(p) : undefined}
                        style={{ ...cor, fontSize: p.lab === "Skin Clinic" ? 16 : 24, color: NEAR_BLACK, fontWeight: 400, cursor: p.lab === "Skin Clinic" ? "pointer" : "default" }}>
                        {p.lab === "Skin Clinic" ? (addedId === p.id ? "✓ Añadido" : "Consultar") : p.price + "€"}
                      </span>
                      <button onClick={() => addToCart(p)}
                        style={{ ...lat, padding: "9px 18px", background: addedId === p.id ? BLUE : NEAR_BLACK, color: WHITE, border: "none", cursor: "pointer", fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", fontWeight: 400, transition: "background 0.2s" }}
                        onMouseEnter={e => { if (addedId !== p.id) e.currentTarget.style.background = BLUE; }}
                        onMouseLeave={e => { if (addedId !== p.id) e.currentTarget.style.background = NEAR_BLACK; }}>
                        {addedId === p.id ? "✓ Añadido" : "Añadir"}
                      </button>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CONSULTA ONLINE */}
      <section id="consulta-online" style={{ padding: isMobile ? "4rem 1.2rem" : "7rem 2.5rem", background: BEIGE }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <AnimatedSection>
            <div style={{ textAlign: "center", marginBottom: "4rem" }}>
              <div style={{ ...lat, fontSize: 10, letterSpacing: 4, color: TEXTGREY, textTransform: "uppercase", fontWeight: 300, marginBottom: "1.2rem" }}>A distancia</div>
              <h2 style={{ ...cor, fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 300, color: NEAR_BLACK, fontStyle: "italic", marginBottom: "1rem" }}>Consulta online</h2>
              <p style={{ ...lat, fontSize: 14, color: TEXTGREY, fontWeight: 300, maxWidth: 500, margin: "0 auto", lineHeight: 1.9 }}>
                Resuelve tus dudas dermatológicas desde casa con la Dra. Elena Roche Gamón. Recibirás una respuesta personalizada por correo electrónico.
              </p>
            </div>
          </AnimatedSection>
          <div className="sobre-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: isMobile ? "2rem" : "4rem", alignItems: "start" }}>
            <AnimatedSection>
              <div style={{ background: WHITE, padding: "2.5rem", border: "1px solid " + BORDERGREY }}>
                <h3 style={{ ...cor, fontSize: 22, fontWeight: 400, color: NEAR_BLACK, marginBottom: "2rem" }}>¿Cómo funciona?</h3>
                {[
                  ["1", "Solicita tu consulta online rellenando el formulario"],
                  ["2", "Te enviamos las condiciones y el enlace de pago seguro por WhatsApp o email"],
                  ["3", "Si estás de acuerdo, realizas el pago y te enviamos el cuestionario médico con las instrucciones para adjuntar fotos"],
                  ["4", "Recibirás un informe con diagnóstico, tratamiento y recomendaciones en un plazo máximo de 5 días laborables"],
                ].map(([n, t]) => (
                  <div key={n} style={{ display: "flex", gap: 14, marginBottom: "1.4rem", alignItems: "flex-start" }}>
                    <div style={{ width: 26, height: 26, borderRadius: "50%", background: BLUE_LIGHT, border: "1px solid " + BLUE, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <span style={{ ...cor, fontSize: 13, color: BLUE }}>{n}</span>
                    </div>
                    <p style={{ ...lat, fontSize: 14, color: TEXTGREY, lineHeight: 1.7, fontWeight: 300, paddingTop: 3 }}>{t}</p>
                  </div>
                ))}
                <div style={{ marginTop: "2rem", padding: "1.5rem", background: BEIGE, border: "1px solid " + BEIGE_DARK }}>
                  <div style={{ ...lat, fontSize: 9, letterSpacing: 2.5, color: BLUE, textTransform: "uppercase", fontWeight: 400, marginBottom: 8 }}>Precio de la consulta</div>
                  <div style={{ ...cor, fontSize: 22, color: NEAR_BLACK, fontWeight: 400 }}>60 € — Consulta online</div>
                  <div style={{ ...lat, fontSize: 12, color: TEXTGREY, marginTop: 6, fontWeight: 300, lineHeight: 1.7 }}>Pago seguro mediante enlace por WhatsApp o email</div>
                </div>
                <button onClick={() => setShowConditions(!showConditions)}
                  style={{ ...lat, background: "none", border: "none", cursor: "pointer", color: BLUE, fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", display: "flex", alignItems: "center", gap: 8, padding: "1.25rem 0", width: "100%" }}>
                  {showConditions ? "Ocultar condiciones ↑" : "Ver condiciones legales ↓"}
                </button>
                {showConditions && (
                  <div style={{ borderTop: "1px solid " + BORDERGREY, paddingTop: "1.25rem" }}>
                    {[
                      "Cada pago hace referencia a UN motivo de consulta.",
                      "Recibirá respuesta en un plazo máximo de 5 días laborables.",
                      "Tras la evaluación se emitirá un informe con diagnóstico, tratamiento y recetas si procede, en lenguaje sencillo. Dispone de 7 días para consultar dudas relativas al tratamiento indicado.",
                      "El pago de una visita por mensajería NO incluye visitas de seguimiento posteriores por mensajería ni presenciales.",
                      "El/la usuario/a acepta que cualquier consulta realizada a través de este servicio está sujeta a las limitaciones que implica la asistencia telemática.",
                      "El/la usuario/a autoriza que sus datos se introduzcan en la base de datos médica de Clínica Roche.",
                      "Acepta que las recetas le sean enviadas al email de contacto.",
                    ].map((c, i) => (
                      <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: "0.75rem" }}>
                        <span style={{ ...lat, fontSize: 11, color: BLUE, fontWeight: 700, flexShrink: 0 }}>{i + 1}.</span>
                        <span style={{ ...lat, fontSize: 12, color: TEXTGREY, lineHeight: 1.7, fontWeight: 300 }}>{c}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </AnimatedSection>
            <AnimatedSection>
              {consultaSent ? (
                <div style={{ background: WHITE, padding: "3rem", textAlign: "center", border: "1px solid " + BORDERGREY, borderTop: "3px solid " + BLUE }}>
                  <div style={{ fontSize: 36, marginBottom: "1rem" }}>✅</div>
                  <div style={{ ...cor, fontSize: 24, color: NEAR_BLACK, marginBottom: "1rem" }}>¡Consulta enviada!</div>
                  <p style={{ ...lat, fontSize: 14, color: TEXTGREY, lineHeight: 1.8, fontWeight: 300 }}>Hemos recibido tu solicitud. En breve nos pondremos en contacto contigo por WhatsApp para enviarte el enlace de pago y las instrucciones.</p>
                  <button onClick={() => setConsultaSent(false)} style={{ ...lat, marginTop: "1.5rem", background: "none", border: "none", color: BLUE, fontSize: 11, letterSpacing: 2, cursor: "pointer", textTransform: "uppercase" }}>Nueva consulta →</button>
                </div>
              ) : (
                <div style={{ background: WHITE, padding: "3rem", border: "1px solid " + BORDERGREY, borderTop: "3px solid " + BLUE }}>
                  <h3 style={{ ...cor, fontSize: 22, fontWeight: 400, color: NEAR_BLACK, marginBottom: "0.5rem" }}>Solicitar consulta online</h3>
                  <p style={{ ...lat, fontSize: 13, color: TEXTGREY, fontWeight: 300, lineHeight: 1.7, marginBottom: "2rem" }}>
                    Déjanos tus datos y nos pondremos en contacto contigo para enviarte las condiciones y el enlace de pago.
                  </p>
                  {[["nombre", "text", "Nombre completo"], ["telefono", "tel", "Teléfono"], ["email", "email", "Correo electrónico"]].map(([field, type, ph]) => (
                    <div key={field} style={{ marginBottom: "1.2rem" }}>
                      <input type={type} placeholder={ph} value={consultaForm[field]}
                        onChange={e => setConsultaForm(p => ({ ...p, [field]: e.target.value }))}
                        style={{ ...lat, width: "100%", padding: "12px 16px", border: "1px solid " + BORDERGREY, background: BEIGE, fontSize: 14, color: DARKGREY, outline: "none", transition: "border-color 0.2s", fontWeight: 300 }}
                        onFocus={e => e.target.style.borderColor = BLUE}
                        onBlur={e => e.target.style.borderColor = BORDERGREY} />
                    </div>
                  ))}
                  <button onClick={() => {
                      const msg = `Hola, quiero solicitar una consulta online.%0A%0ANombre: ${encodeURIComponent(consultaForm.nombre)}%0ATeléfono: ${encodeURIComponent(consultaForm.telefono)}%0AEmail: ${encodeURIComponent(consultaForm.email)}`;
                      window.open(`https://wa.me/34647528201?text=${msg}`, '_blank');
                      setConsultaSent(true);
                    }}
                    style={{ ...lat, width: "100%", padding: "14px", background: NEAR_BLACK, color: WHITE, border: "none", cursor: "pointer", fontWeight: 400, fontSize: 11, letterSpacing: 2, textTransform: "uppercase", transition: "background 0.2s", marginTop: "0.5rem" }}
                    onMouseEnter={e => e.currentTarget.style.background = BLUE}
                    onMouseLeave={e => e.currentTarget.style.background = NEAR_BLACK}>
                    Solicitar consulta
                  </button>
                </div>
              )}
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* SOBRE NOSOTROS */}
      <section id="sobre-nosotros" style={{ background: WHITE, padding: isMobile ? "4rem 1.2rem" : "7rem 2.5rem" }}>
        <div className="sobre-grid" style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr", gap: isMobile ? "3rem" : "6rem", alignItems: "center" }}>
          <AnimatedSection>
            <div style={{ ...lat, fontSize: 10, letterSpacing: 4, color: TEXTGREY, textTransform: "uppercase", fontWeight: 300, marginBottom: "1.5rem" }}>Quiénes somos</div>
            <h2 style={{ ...cor, fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 300, color: NEAR_BLACK, lineHeight: 1.2, marginBottom: "2rem", fontStyle: "italic" }}>
              Nuestro equipo médico
            </h2>

            {expandedDoctor === "elena" && (<>
              <p style={{ ...lat, fontSize: 14, color: TEXTGREY, lineHeight: 1.9, marginBottom: "1.5rem", fontWeight: 300 }}>
                La <strong style={{ color: NEAR_BLACK, fontWeight: 700 }}>Dra. Elena Roche Gamón</strong> es especialista en Dermatología Médico-Quirúrgica y Venereología con una dilatada y versátil trayectoria que integra la dermatología clínica, la cirugía dermatológica y la medicina estética. Su enfoque integral le permite acompañar al paciente en todas las necesidades de su piel, ofreciendo una atención global, rigurosa y personalizada.
              </p>
              <p style={{ ...lat, fontSize: 14, color: TEXTGREY, lineHeight: 1.9, marginBottom: "1.5rem", fontWeight: 300 }}>
                Especial mención merece su papel como referente en tricología y trasplante capilar, donde acumula más de 15 años de experiencia y más de 500 cirugías realizadas. Su perfeccionismo y atención al detalle la convierten en garantía de resultados naturales y duraderos.
              </p>
              <p style={{ ...lat, fontSize: 14, color: TEXTGREY, lineHeight: 1.9, marginBottom: "2rem", fontWeight: 300 }}>
                Comparte su experiencia como profesora del Máster en Medicina y Restauración Capilar de la Universidad Católica de Valencia, formando a los especialistas del futuro en esta disciplina.
              </p>
              <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap" }}>
                {[["+ 15 años", "Trasplante capilar"], ["+ 500", "cirugías realizadas"], ["+ 100", "publicaciones científicas"]].map(([n, l]) => (
                  <div key={l} style={{ borderLeft: "2px solid " + BLUE, paddingLeft: 12 }}>
                    <div style={{ ...cor, color: BLUE, fontSize: 20, fontWeight: 400 }}>{n}</div>
                    <div style={{ ...lat, color: TEXTGREY, fontSize: 11, marginTop: 2, fontWeight: 300 }}>{l}</div>
                  </div>
                ))}
              </div>
            </>)}

            {expandedDoctor === "lucia" && (<>
              <p style={{ ...lat, fontSize: 14, color: TEXTGREY, lineHeight: 1.9, marginBottom: "1.5rem", fontWeight: 300 }}>
                La <strong style={{ color: NEAR_BLACK, fontWeight: 700 }}>Dra. Lucía Gámez Pérez</strong> es especialista en Dermatología Médico-Quirúrgica y Venereología con una sólida formación académica y amplia experiencia en dermatología clínica y medicina estética. Su calidez y cercanía la convierten en una profesional que genera confianza desde el primer momento.
              </p>
            </>)}
          </AnimatedSection>
          <AnimatedSection>
            <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
              {/* Dra. Elena Roche */}
              <div style={{ position: "relative", cursor: "pointer" }} onClick={() => setExpandedDoctor("elena")}>
                <div style={{ background: expandedDoctor === "elena" ? WHITE : BEIGE, padding: "2.5rem", position: "relative", border: "1px solid " + (expandedDoctor === "elena" ? BLUE : BORDERGREY), transition: "all 0.2s" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: "0.5rem" }}>
                    <div style={{ width: 120, height: 120, borderRadius: "50%", overflow: "hidden", flexShrink: 0, border: "2px solid " + BORDERGREY }}>
                      <img src={img057} alt="Dra. Elena Roche Gamón" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 15%" }} />
                    </div>
                    <div>
                      <div style={{ ...cor, fontSize: 20, color: NEAR_BLACK, fontWeight: 400 }}>Dra. Elena Roche Gamón <span style={{ ...lat, fontSize: 10, color: TEXTGREY, fontWeight: 300, letterSpacing: 0 }}>· Col. nº 46196760</span></div>
                      <div style={{ ...lat, fontSize: 10, color: BLUE, letterSpacing: 2, textTransform: "uppercase", fontWeight: 400, marginTop: 4 }}>Directora · Especialista en Tricología y Trasplante Capilar</div>
                    </div>
                  </div>
                  {expandedDoctor === "elena" && (
                    <>
                      <div style={{ height: 1, background: BORDERGREY, margin: "1.25rem 0" }} />
                      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                        {[
                          "Licenciatura en Medicina y Cirugía, Universidad de Valencia",
                          "MIR Dermatología, Hospital General Universitario de Valencia",
                          "Diploma de Estudios Avanzados en Dermatología y Venereología, Universidad de Valencia — Sobresaliente",
                          "Profesora del Máster en Medicina y Restauración Capilar, Universidad Católica de Valencia",
                          "Directora de Roche Clinic desde 2009",
                          "Más de 500 cirugías de trasplante capilar realizadas",
                          "Premio al mejor residente de su promoción, Hospital General Universitario de Valencia",
                          "Más de 100 publicaciones en revistas científicas nacionales e internacionales",
                        ].map((item, i) => (
                          <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                            <div style={{ width: 4, height: 4, borderRadius: "50%", background: BLUE, flexShrink: 0, marginTop: 6 }} />
                            <span style={{ ...lat, fontSize: 12, color: TEXTGREY, lineHeight: 1.7, fontWeight: 300 }}>{item}</span>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Dra. Lucía Gámez */}
              <div style={{ position: "relative", cursor: "pointer" }} onClick={() => setExpandedDoctor("lucia")}>
                <div style={{ background: expandedDoctor === "lucia" ? WHITE : BEIGE, padding: "2.5rem", position: "relative", border: "1px solid " + (expandedDoctor === "lucia" ? BLUE : BORDERGREY), transition: "all 0.2s" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: "0.5rem" }}>
                    <div style={{ width: 56, height: 56, borderRadius: "50%", background: WHITE, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid " + BORDERGREY, flexShrink: 0 }}>
                      <span style={{ ...cor, fontSize: 18, color: BLUE }}>LG</span>
                    </div>
                    <div>
                      <div style={{ ...cor, fontSize: 20, color: NEAR_BLACK, fontWeight: 400 }}>Dra. Lucía Gámez Pérez <span style={{ ...lat, fontSize: 10, color: TEXTGREY, fontWeight: 300, letterSpacing: 0 }}>· Col. nº 464620958</span></div>
                      <div style={{ ...lat, fontSize: 10, color: BLUE, letterSpacing: 2, textTransform: "uppercase", fontWeight: 400, marginTop: 4 }}>Especialista en Dermatología Médico-Quirúrgica y Venereología</div>
                    </div>
                  </div>
                  {expandedDoctor === "lucia" && (
                    <>
                      <div style={{ height: 1, background: BORDERGREY, margin: "1.25rem 0" }} />
                      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                        {[
                          "Licenciatura en Medicina y Cirugía, Universidad de Valencia",
                          "MIR Dermatología, Hospital Clínico Universitario de Valencia",
                          "Diploma de Estudios Avanzados en Dermatología y Venereología, Universidad de Valencia — Sobresaliente",
                          "Máster en Técnicas Avanzadas Estéticas y Láser, Universidad CEU Cardenal Herrera",
                        ].map((item, i) => (
                          <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                            <div style={{ width: 4, height: 4, borderRadius: "50%", background: BLUE, flexShrink: 0, marginTop: 6 }} />
                            <span style={{ ...lat, fontSize: 12, color: TEXTGREY, lineHeight: 1.7, fontWeight: 300 }}>{item}</span>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" style={{ background: BEIGE, padding: isMobile ? "4rem 1.2rem" : "7rem 2.5rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <AnimatedSection>
            <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
              <div style={{ ...lat, fontSize: 10, letterSpacing: 4, color: TEXTGREY, textTransform: "uppercase", fontWeight: 300, marginBottom: "1.2rem" }}>Contacto</div>
              <h2 style={{ ...cor, fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 300, color: NEAR_BLACK, fontStyle: "italic" }}>Pide tu cita</h2>
            </div>
          </AnimatedSection>

          <div style={{ marginBottom: "3rem" }}>
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1555!2d-0.404662!3d39.407094!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd604dd4624408bb%3A0x483c9b462341e84d!2sCl%C3%ADnica+Roche!5e0!3m2!1ses!2ses!4v1715000000000!5m2!1ses!2ses"
              width="100%" height="280" style={{ border: "none", display: "block", filter: "grayscale(15%) sepia(8%)" }}
              allowFullScreen loading="lazy" title="Roche Clinic" />
          </div>

          <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: isMobile ? "2.5rem" : "4rem", alignItems: "start" }}>
            <AnimatedSection>
              <h3 style={{ ...cor, fontSize: 22, fontWeight: 400, color: NEAR_BLACK, marginBottom: "2rem" }}>Información de contacto</h3>
              {[["📍", "Dirección", "ADDR:Calle Emili Ferrer 2a bajo, Catarroja (Valencia)"], ["✉️", "Email", "clinicaroche@gmail.com"], ["🕐", "Horario", "Lun y Mié: 9:30–13:30 y 15:30–20:00\nMar y Jue: 9:00–14:30"], ["📷", "Instagram", "INSTA:@rocheclinic"]].map(([icon, label, val]) => (
                <div key={label} style={{ display: "flex", gap: 14, marginBottom: "1.75rem", alignItems: "flex-start" }}>
                  <span style={{ fontSize: 15, marginTop: 2, opacity: 0.4 }}>{icon}</span>
                  <div>
                    <div style={{ ...lat, fontSize: 9, letterSpacing: 2.5, color: BLUE, textTransform: "uppercase", fontWeight: 400, marginBottom: 4 }}>{label}</div>
                    <div style={{ ...lat, fontSize: 14, color: DARKGREY, fontWeight: 300, whiteSpace: "pre-line" }}>
                      {val.startsWith("INSTA:") ? (
                        <a href="https://www.instagram.com/rocheclinic?igsh=MW1vaGRrOWVuYXBlcA==" target="_blank" rel="noreferrer" style={{ ...lat, color: DARKGREY, textDecoration: "none", borderBottom: "1px solid " + BORDERGREY }}>{val.slice(6)}</a>
                      ) : val.startsWith("ADDR:") ? (() => { const txt = val.slice(5); const m = txt.match(/^(.*?)(\d+)(.*)/); return m ? <>{m[1]}<span style={{ fontSize: 18 }}>{m[2]}</span>{m[3]}</> : txt; })() : val}
                    </div>
                    {val.startsWith("ADDR:") && (
                      <a href="https://www.google.com/maps/place/Cl%C3%ADnica+Roche/@39.407094,-0.404662,17z/data=!3m1!4b1!4m6!3m5!1s0xd604dd4624408bb:0x483c9b462341e84d!8m2!3d39.407094!4d-0.4020817!16s%2Fg%2F1hc0v4bx9" target="_blank" rel="noreferrer"
                        style={{ ...lat, fontSize: 11, color: BLUE, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 4, marginTop: 6, borderBottom: "1px solid " + BLUE }}>
                        Ver en Google Maps →
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </AnimatedSection>
            <AnimatedSection>
              <div style={{ background: WHITE, padding: "3rem", border: "1px solid " + BORDERGREY, borderTop: "3px solid " + BLUE }}>
                <div style={{ marginBottom: "1.5rem" }}>
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke={BLUE} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15.05 5A5 5 0 0119 8.95M15.05 1A9 9 0 0123 8.94M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.01 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0122 16.92z"/>
                  </svg>
                </div>
                <h3 style={{ ...cor, fontSize: 24, fontWeight: 400, color: NEAR_BLACK, lineHeight: 1.3, marginBottom: "1rem", fontStyle: "italic" }}>¿Quieres pedir cita?</h3>
                <p style={{ ...lat, fontSize: 14, color: TEXTGREY, lineHeight: 1.8, fontWeight: 300, marginBottom: "2rem" }}>
                  Para concertar una cita, llámanos directamente. Estaremos encantados de atenderte.
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {["647 528 201", "960 914 274"].map(tel => (
                    <a key={tel} href={"tel:" + tel.replace(/ /g, "")}
                      style={{ ...lat, display: "flex", alignItems: "center", gap: 14, padding: "14px 20px", border: "1px solid " + BORDERGREY, color: DARKGREY, textDecoration: "none", fontSize: 18, fontWeight: 300, transition: "all 0.2s", background: WHITE }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = BLUE; e.currentTarget.style.color = BLUE; e.currentTarget.style.background = BLUE_LIGHT; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = BORDERGREY; e.currentTarget.style.color = DARKGREY; e.currentTarget.style.background = WHITE; }}>
                      <span style={{ color: BLUE, fontSize: 13 }}>→</span>{tel}
                    </a>
                  ))}
                </div>
                <p style={{ ...lat, fontSize: 14, color: TEXTGREY, marginTop: "1.5rem", lineHeight: 1.7, fontWeight: 300 }}>
                  Si no podemos atender tu llamada, te contactaremos lo antes posible.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: NEAR_BLACK, padding: isMobile ? "2rem 1.2rem" : "2.5rem 2.5rem" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", alignItems: isMobile ? "flex-start" : "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16, flexDirection: isMobile ? "column" : "row" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <span style={{ ...cor, fontSize: 20, fontWeight: 400, color: WHITE }}>Roche</span>
              <span style={{ width: 4, height: 4, borderRadius: "50%", background: BLUE, flexShrink: 0 }} />
              <span style={{ ...cor, fontSize: 20, fontWeight: 400, color: WHITE }}>clinic</span>
            </div>
            <div style={{ ...lat, fontSize: 10, letterSpacing: 2, color: TEXTGREY, fontWeight: 300 }}>© 2025 · Todos los derechos reservados</div>
          </div>
          <div style={{ display: isMobile ? "none" : "flex", alignItems: "center", gap: "2rem" }}>
            {navLinks.map(link => (
              <button key={link} onClick={() => scrollTo(link)}
                style={{ ...lat, background: "none", border: "none", cursor: "pointer", color: TEXTGREY, fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", transition: "color 0.2s", fontWeight: 300 }}
                onMouseEnter={e => e.currentTarget.style.color = BLUE}
                onMouseLeave={e => e.currentTarget.style.color = TEXTGREY}>
                {link}
              </button>
            ))}
            <a href="https://www.instagram.com/rocheclinic?igsh=MW1vaGRrOWVuYXBlcA==" target="_blank" rel="noreferrer"
              style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 32, height: 32, border: "1px solid rgba(255,255,255,0.15)", color: TEXTGREY, transition: "all 0.2s", textDecoration: "none" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = BLUE; e.currentTarget.style.color = BLUE; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"; e.currentTarget.style.color = TEXTGREY; }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
