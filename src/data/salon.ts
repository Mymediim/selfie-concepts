export const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const page = (slug = '') => `${base}/${slug ? slug + '/' : ''}`;
export const image = (name: string) => `${base}/images/${name}.webp`;
export const salon = {
  phone: '+7 949 464-85-17', tel: 'tel:+79494648517',
  telegram: 'https://t.me/color_stydio', vk: 'https://vk.ru/color_stydio',
  max: 'https://max.ru/channel_selfie_beauty_studio',
  yandex: 'https://yandex.ru/maps/org/77772692583/',
  route: 'https://yandex.ru/maps/?rtext=~48.29976%2C38.018167&rtt=auto',
};
export const concepts = [
  {slug:'details', name:'Красота в деталях', label:'Светлая эстетика', color:'#efe6df', photo:'hair', description:'Мягкий свет, естественные оттенки и красота настоящих работ.'},
  {slug:'art', name:'Искусство преображения', label:'Выразительное портфолио', color:'#242424', photo:'makeup', description:'Смелая композиция и крупные планы. Всё внимание — результату.'},
  {slug:'place', name:'Цвет вашего настроения', label:'Смелый цвет', color:'#d3c1f2', photo:'look', description:'Сиреневый, насыщенный синий и вишнёвый. Крупная типографика и цветовые секции.'},
];
export const works = [
  {photo:'hair',title:'Мягкие переходы цвета',category:'hair',label:'Окрашивание Freehand',source:'https://t.me/color_stydio/2687'},
  {photo:'silver',title:'Красота серебристых оттенков',category:'hair',label:'Интеграция седины',source:'https://t.me/color_stydio/2700'},
  {photo:'makeup',title:'Выразительность в деталях',category:'makeup',label:'Макияж · мастер Любовь',source:'https://t.me/color_stydio/2708'},
  {photo:'nails',title:'Нежный белый',category:'nails',label:'Маникюр · мастер Яна',source:'https://t.me/color_stydio/2714'},
  {photo:'look',title:'Образ для особого вечера',category:'makeup',label:'Макияж и причёска',source:'https://t.me/color_stydio/2719'},
  {photo:'yandex-french',title:'Линии, которые влюбляют',category:'nails',label:'Выкладной френч · мастер Ангелина',source:'https://yandex.ru/maps/org/77772692583/'},
];
