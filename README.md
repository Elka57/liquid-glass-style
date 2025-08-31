# 💧 LiquidGlassStyle

Независимый React‑компонент с тремя пресетами “liquid glass”: shine, blur, transparent. Работает из коробки с backdrop‑filter и SVG displacement, без внешних зависимостей и без привязки к фону страницы.

## Возможности

Три готовых пресета:
  - shine — яркий, “молочный” стеклянный блок с бликом.
  - blur — мягкий эффект с чуть более крупной рябью.
  - transparent — почти чистое стекло с деликатной рябью.
Реалистичный вид без копирования фона внутрь компонента.
Медленная, едва заметная анимация ряби (можно отключить, если удалить аниматор из SVG).

## Демо

https://elka57.github.io/liquid-glass-style/

## Установка

1. Добавьте SVG‑фильтры один раз в HTML (например, в index.html  перед </body>):

```html

<svg width="0" height="0" style="position:absolute">
  <!-- Мелкая рябь для UI-элементов -->
  <filter id="lg-liquid-ui" primitiveUnits="objectBoundingBox" x="0" y="0" width="1" height="1">
    <feTurbulence type="fractalNoise" baseFrequency="0.018 0.022" numOctaves="1" seed="7" result="turb">
      <animate attributeName="baseFrequency" dur="24s"
               values="0.018 0.022; 0.016 0.020; 0.018 0.022"
               repeatCount="indefinite"/>
    </feTurbulence>
    <feGaussianBlur in="turb" stdDeviation="0.010" result="turb-blur"/>
    <feColorMatrix in="turb-blur" type="saturate" values="0" result="turb-gray"/>
    <feDisplacementMap in="SourceGraphic" in2="turb-gray" scale="2"
                       xChannelSelector="R" yChannelSelector="G"/>
  </filter>

  <!-- Более крупные волны для контейнеров -->
  <filter id="lg-liquid-container" x="-12%" y="-12%" width="124%" height="124%">
    <feTurbulence type="fractalNoise" baseFrequency="0.008 0.009" numOctaves="2" seed="42" result="turb">
      <animate attributeName="baseFrequency" dur="28s"
               values="0.008 0.009; 0.007 0.008; 0.008 0.009"
               repeatCount="indefinite"/>
    </feTurbulence>
    <feGaussianBlur in="turb" stdDeviation="0.6" result="turb-blur"/>
    <feColorMatrix in="turb-blur" type="saturate" values="0" result="turb-gray"/>
    <feDisplacementMap in="SourceGraphic" in2="turb-gray" scale="10"
                       xChannelSelector="R" yChannelSelector="G"/>
  </filter>
</svg>
```
2. Подключите компонент LiquidGlassStyle.jsx в проект.

## Использование

```jsx

import LiquidGlassStyle from "./LiquidGlassStyle";

export default function Demo() {
  return (
    <div className="grid">
      <LiquidGlassStyle type="shine" className="card-size">
        Блок с эффектом "shine"
      </LiquidGlassStyle>

      <LiquidGlassStyle type="transparent" className="card-size">
        Блок с эффектом "transparent"
      </LiquidGlassStyle>

      <LiquidGlassStyle type="blur" className="card-size">
        Блок с эффектом "blur"
      </LiquidGlassStyle>
    </div>
  );
}
```

Пропсы:
- type: 'shine' | 'blur' | 'transparent'
- className?: строка для кастомных размеров/отступов
- children?: любой контент

## Как это работает

- Компонент рисует несколько слоёв: стеклянная “молочность”, рябь (SVG displacement), спекуляры (внутренние блики), дополнительный блик для shine, и слой с вашим контентом.
- Фактурность создаётся сочетанием backdrop-filter и SVG‑фильтров. Это даёт достоверный “liquid glass” без копирования фона страницы и без сложной конфигурации.

Если хотите тонко настроить интенсивность, границы и рябь — загляните в LiquidGlassStyle.module.scss и подправьте значения blur/saturate/contrast или масштаб смещения в фильтрах SVG.

## Советы

- Эффект сильнее читается на контрастном или текстурном фоне. На однотонном градиенте выглядит мягче — это нормально.
- Не злоупотребляйте большим количеством крупных блоков с анимацией: и backdrop-filter, и SVG‑фильтры дорогие. Анимации сделаны очень медленными специально для экономии ресурсов.

## Лицензия

MIT — свободно для личного и коммерческого использования. Полный текст лицензии смотрите в файле LICENSE.

## P.S.

Компонент делался для личного проекта, просто захотелось поделиться. 
Работаю над эффектами преломления. 
В Safari в shine появляются артефакты по углам. 