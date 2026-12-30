import { MIL } from './idioma.js';
// ¿Dónde estamos?: cinco sitios reales en 360°, una chincheta en el mapa y gana quien se quede más cerca
export const N = 5, LOOK = 45e3, SHOW = 10e3;
// Fotos de Wikimedia Commons con licencia libre: [clave, sitio, país, código, lat, lon, ancho original, archivo, autor, licencia, dato]
const RAW = [
  ['eiffel', 'Torre Eiffel, París', 'Francia', 'FR', 48.85908, 2.29287, 5760, '5/5a/Mapillary_%284jQnB8XkNUM3E59wDzG1Io%29_%28Harsake%29_2024-06-10_06H23M43S000.jpg', 'Harsake', 'CC BY-SA 4.0', 'En verano el hierro se dilata y la torre crece unos 15 centímetros.'],
  ['louvre', 'Louvre, París', 'Francia', 'FR', 48.86169, 2.33342, 12864, 'd/d6/Louvre_panosphere_20200303.jpg', 'Daniel Kraft', 'CC BY-SA 3.0', 'Antes de ser museo fue fortaleza y palacio de los reyes de Francia.'],
  ['londres', 'Puente de Westminster, Londres', 'Reino Unido', 'GB', 51.50076, -0.12121, 12750, '6/6f/Westminster_Bridge_panosphere_20250522.jpg', 'Domob', 'CC BY-SA 4.0', 'Big Ben es el nombre de la campana, no el de la torre.'],
  ['roma', 'Coliseo, Roma', 'Italia', 'IT', 41.89, 12.49115, 7680, 'b/b8/Mapillary_%28cbpvK42wjRoZV3Tri0Iaxy%29_%28mapconcierge%29_2025-03-06_07H17M12S505.jpg', 'mapconcierge', 'CC BY-SA 4.0', 'Cabían unas 50.000 personas y la entrada era gratis.'],
  ['vaticano', 'Plaza de San Pedro', 'Ciudad del Vaticano', 'VA', 41.90206, 12.45747, 7680, 'c/c8/Mapillary_%28mapconcierge%29_2025-04-21_14H36M30S514_%282112408869182068_at_m2eOt8RdrXv9nx3oSl6ZgJ_with_RICOH_RICOH_THETA_X%29.jpg', 'mapconcierge', 'CC BY-SA 4.0', 'Es la plaza principal del país más pequeño del mundo.'],
  ['venecia', 'Plaza de San Marcos, Venecia', 'Italia', 'IT', 45.43428, 12.33846, 16384, '4/43/Piazza_san_marco_%E2%80%93_Panorama_%28Greg_Zaal_and_Rico_Cilliers_via_Poly_Haven%29.jpg', 'Greg Zaal y Rico Cilliers', 'CC0', 'La ciudad se reparte en más de cien islas unidas por puentes.'],
  ['berlin', 'Puerta de Brandeburgo, Berlín', 'Alemania', 'DE', 52.51631, 13.37809, 7296, '4/40/2024-03-19_192645_Berlin_Brandenburger_Tor.jpg', 'Tim Rademacher', 'CC BY-SA 4.0', 'Durante casi treinta años quedó encerrada junto al Muro.'],
  ['bruselas', 'Grand-Place, Bruselas', 'Bélgica', 'BE', 50.84668, 4.35269, 8704, '6/6a/Grand-Place%2C_Brussels%2C_photosphere.jpg', 'Sdkb', 'CC BY-SA 4.0', 'Cada dos veranos la cubren con una alfombra de flores gigante.'],
  ['santorini', 'Imerovigli, Santorini', 'Grecia', 'GR', 36.43105, 25.42463, 10000, 'b/b3/Imerovigli_Panoramic_360_View_-_Santorini.jpg', 'Anna Tsolidou', 'CC BY-SA 4.0', 'La bahía es el cráter de un volcán que se hundió en el mar.'],
  ['reikiavik', 'Hallgrímskirkja, Reikiavik', 'Islandia', 'IS', 64.14251, -21.92743, 5760, 'd/d3/Hallgr%C3%ADmskirkja_Reykjavik_Iceland_360_degree_panorama_2026-02-08_08-00-31_1.jpg', 'G. Edward Johnson', 'CC BY 4.0', 'La fachada imita las columnas de basalto de los volcanes.'],
  ['geysir', 'Géiser Strokkur', 'Islandia', 'IS', 64.31276, -20.30035, 5760, '8/8d/Strokkur_Geysir_Iceland_360_degree_panorama_2026-02-06_07-59-00_1.jpg', 'G. Edward Johnson', 'CC BY 4.0', 'La palabra géiser viene de aquí: de Geysir, su vecino.'],
  ['alpes', 'Gornergrat, frente al Cervino', 'Suiza', 'CH', 45.98219, 7.78225, 19218, '4/48/Gornergrat_360_Grad_Panorama.jpg', 'Daniel Reust', 'CC BY-SA 4.0', 'Se llega en un tren cremallera que sube hasta los 3.089 metros.'],
  ['bombay', 'Puerta de la India, Bombay', 'India', 'IN', 18.9225, 72.8341, 6528, 'b/bc/Pano-20230403-Gateway-of-India.jpg', 'Fuzheado', 'CC BY-SA 4.0', 'Se levantó para recordar la visita del rey Jorge V en 1911.'],
  ['katmandu', 'Swayambhunath, Katmandú', 'Nepal', 'NP', 27.71626, 85.28392, 8704, '4/4e/Swayambhunath_Area_01_360.jpg', 'Acharya Bipin', 'CC BY-SA 4.0', 'Lo llaman el templo de los monos, y se entiende al llegar.'],
  ['ruta66', 'Roy’s Motel, Ruta 66', 'Estados Unidos', 'US', 34.55858, -115.74333, 5760, '0/07/360_degree_panorama_Roys_Motel_Amboy_CA_2026-04-05_12-43-59_1.jpg', 'G. Edward Johnson', 'CC BY 4.0', 'Está en Amboy, un pueblo casi vacío del desierto de Mojave.'],
  ['washington', 'Monumento a Lincoln, Washington', 'Estados Unidos', 'US', 38.8892, -77.05007, 6720, 'e/ed/Lincoln_Memorial_Interior%2C_360_degrees_%28acf47c1c-9601-4b1b-9225-cf25f6a89bf9%29.jpg', 'NPS', 'dominio público', 'En esta escalinata dijo Martin Luther King que tenía un sueño.'],
  ['canon', 'Gran Cañón del Colorado', 'Estados Unidos', 'US', 36.04419, -111.82615, 5376, '8/8a/Grand_Canyon_National_Park-_Desert_View_Point_and_Watchtower.jpg', 'Grand Canyon NPS', 'CC BY 2.0', 'Mide unos 446 kilómetros de largo.'],
  ['niagara', 'Cataratas del Niágara', 'Canadá', 'CA', 43.0796, -79.07825, 5760, 'e/e9/360_photo_between_Horseshoe_and_American_Falls_Niagara_Falls_Canada_2025-09-06_19-12-46_1.jpg', 'G. Edward Johnson', 'CC BY 4.0', 'El agua hace de frontera entre Canadá y Estados Unidos.'],
  ['mexico', 'Zócalo, Ciudad de México', 'México', 'MX', 19.43275, -99.13332, 12000, 'b/b4/Panorama_esf%C3%A9rico_de_la_Plaza_de_la_Constituci%C3%B3n_de_la_Ciudad_de_M%C3%A9xico.jpg', 'ProtoplasmaKid', 'CC BY-SA 4.0', 'Debajo están los restos de Tenochtitlan, la capital azteca.'],
  ['teotihuacan', 'Pirámides de Teotihuacán', 'México', 'MX', 19.69899, -98.84415, 6528, '0/06/Teotihuacan_Mexico_20251126_panorama_360.jpg', 'Fuzheado', 'CC0', 'Cuando llegaron los aztecas ya llevaba siglos abandonada.'],
  ['iguazu', 'Cataratas del Iguazú', 'Brasil y Argentina', 'BR', -25.69098, -54.43704, 7168, 'f/f5/Cataratas_do_Igua%C3%A7u_-_Panorama_360.jpg', 'Ricardo de Sampaio Dagnino', 'CC BY-SA 4.0', 'Son unos 275 saltos de agua en fila.'],
  ['cabo', 'Montaña de la Mesa, Ciudad del Cabo', 'Sudáfrica', 'ZA', -33.95855, 18.40561, 16384, 'd/da/Table_mountain_1_%E2%80%93_Panorama_%28Greg_Zaal_and_Rico_Cilliers_via_Poly_Haven%29.jpg', 'Greg Zaal y Rico Cilliers', 'CC0', 'A la nube que la cubre la llaman el mantel.'],
  ['muralla', 'Gran Muralla, Mutianyu', 'China', 'CN', 40.4329, 116.57, 8192, 'b/b7/Mutianyu_%E2%80%93_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg', 'Greg Zaal', 'CC0', 'Estás dentro de una de sus torres de vigilancia.'],
  ['shanghai', 'El Bund, Shanghái', 'China', 'CN', 31.24168, 121.48601, 16384, '8/88/Shanghai_bund_%E2%80%93_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg', 'Greg Zaal', 'CC0', 'Los rascacielos de enfrente eran campos y almacenes hasta los noventa.'],
  ['pekin', 'Puerta de Zhengyang, Pekín', 'China', 'CN', 39.90098, 116.39789, 16384, '3/3d/Zhengyang_gate_%E2%80%93_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg', 'Greg Zaal', 'CC0', 'Está al sur de Tiananmén, en el eje de la Ciudad Prohibida.'],
  ['tokio', 'Shinjuku, Tokio', 'Japón', 'JP', 35.69186, 139.70128, 4992, '3/3d/360_panorama_-_Japan_-_Shinjuku_Station_-_east_exit_-_Nov_1_2016.jpg', 'nesnad', 'CC BY-SA 3.0', 'Es la estación con más viajeros del mundo.'],
  ['retiro', 'Parque del Retiro, Madrid', 'España', 'ES', 40.41721, -3.6831, 5760, 'f/fc/360_panorama_Monument_to_Alfonso_XII_Madrid_2026-08-15_04-29-59_1.jpg', 'G. Edward Johnson', 'CC BY 4.0', 'El monumento que mira al estanque es el de Alfonso XII.'],
  ['sol', 'Puerta del Sol, Madrid', 'España', 'ES', 40.4169, -3.70262, 5660, '4/4b/Mapillary_%28brnojom78tgxkhnpwfg7n9%29_%28ccossio%29_2017-05-19_05H27M24S000.jpg', 'ccossio', 'CC BY-SA 4.0', 'En Nochevieja, de aquí salen las doce campanadas.'],
  ['moscu', 'Catedral de San Basilio, Moscú', 'Rusia', 'RU', 55.75278, 37.62367, 5760, '0/05/Mapillary_%28maxfromh%29_2020-07-01_05H16M14S000_%28266815358527665_at_qc19xszhiv5ttybu453get_with_GoPro_GoPro_Max%29.jpg', 'maxfromh', 'CC BY-SA 4.0', 'La mandó construir Iván el Terrible en el siglo XVI.'],
  ['amsterdam', 'Canales de Ámsterdam', 'Países Bajos', 'NL', 52.37463, 4.88807, 8000, '3/33/Mapillary_%28MOhnWRiMH9YywAA_l23Ydg%29_%28amsterdam%29_2016-08-17_05H57M48S454.jpg', 'amsterdam', 'CC BY-SA 4.0', 'Tiene más de mil puentes y más bicis que habitantes.'],
  ['bangkok', 'Columpio Gigante, Bangkok', 'Tailandia', 'TH', 13.752, 100.50132, 7680, '7/76/Mapillary_%28JIgtm4r7flTEpoxc28sjDG%29_%28mapconcierge%29_2024-12-18_02H00M32S034.jpg', 'mapconcierge', 'CC BY-SA 4.0', 'Los valientes se columpiaban en él para atrapar una bolsa de monedas.'],
  ['habana', 'Gran Teatro, La Habana', 'Cuba', 'CU', 23.13627, -82.35962, 5660, 'a/a7/Mapillary_16H47M30S000_La_Habana_cu_%28_0ELnhDot6i_VZAi5SR1sA%2C_469586530822344%29_%28gyllen%29_2016-12-20.jpg', 'gyllen', 'CC BY-SA 4.0', 'Es la sede del Ballet Nacional de Cuba, al lado del Capitolio.'],
  ['times', 'Times Square, Nueva York', 'Estados Unidos', 'US', 40.75851, -73.98558, 5760, '7/74/Mapillary_%2850GnIhPjvNzgDSRtlBMafH%29_%28CartographDots%29_2022-06-28_12H31M20S000.jpg', 'CartographDots', 'CC BY-SA 4.0', 'En Nochevieja baja aquí una bola luminosa, seis horas más tarde que en España.'],
  ['machu', 'Machu Picchu', 'Perú', 'PE', -13.16339, -72.54451, 4096, 'b/b0/Mapillary_%2838thnbClp0kOZUc5WNDfYK%29_%28jaderbavaresco%29_2023-12-29_09H43M52S178_%287324758794221145_via_GoPro_GoPro_Max%29.jpg', 'jaderbavaresco', 'CC BY-SA 4.0', 'Las piedras encajan sin cemento.'],
  ['everest', 'Campo base del Everest', 'Nepal', 'NP', 28.00443, 86.85711, 7680, '8/84/Mapillary_%28gallimaps%29_2024-04-30_06H50M25S000_%281133332504454607_at_rRikwTcQ7W9zA8F5x4SpIe_with_Labpano_Pilot_Era%29.jpg', 'gallimaps', 'CC BY-SA 4.0', 'Está a más de 5.300 metros: aquí falta la mitad del aire.'],
  ['libertad', 'Estatua de la Libertad, Nueva York', 'Estados Unidos', 'US', 40.68876, -74.04504, 5760, 'b/ba/Mapillary_%28CartographDots%29_2022-02-14_13H08M49S000_%28279540804346503_at_cghNJ9XCpEOxRM7uZi8lKF_with_GoPro_Max%29.jpg', 'CartographDots', 'CC BY-SA 4.0', 'Fue un regalo de Francia, y el esqueleto de hierro es de Eiffel.'],
  ['towerbridge', 'Tower Bridge, Londres', 'Reino Unido', 'GB', 51.50548, -0.07531, 13504, 'c/c2/Mapillary_%28jeffreymartin%29_2023-06-23_07H40M51S500_%281864352314021279_at_bFpYnh2NBwAs8dux3DkmCL_with_none%29.jpg', 'jeffreymartin', 'CC BY-SA 4.0', 'Se abre unas 800 veces al año para que pasen barcos.'],
  ['milan', 'Plaza del Duomo, Milán', 'Italia', 'IT', 45.46457, 9.19087, 7680, 'a/a4/Mapillary_%28iESwWe9NqZsgJGhVrFMXPo%29_%28mapconcierge%29_2025-03-17_15H23M27S501.jpg', 'mapconcierge', 'CC BY-SA 4.0', 'La catedral se empezó en 1386 y tardó casi seis siglos.'],
  ['florencia', 'Ponte Vecchio, Florencia', 'Italia', 'IT', 43.76869, 11.25366, 6720, 'a/a4/Italien_360%C2%B0_Panorama_2022_Ponte_Vecchio.jpg', 'DrTrumpet', 'CC BY 3.0', 'En 1593 echaron a los carniceros del puente y entraron los joyeros.'],
  ['oporto', 'Orilla del Duero, Oporto', 'Portugal', 'PT', 41.14118, -8.60794, 5760, '7/7f/Mapillary_%286FDT7i1xndOjK2JChYz9y5%29_%28skfd%29_2022-02-20_15H36M20S000.jpg', 'skfd', 'CC BY-SA 4.0', 'El vino de Oporto se guarda en bodegas de la otra orilla, en Gaia.'],
  ['acropolis', 'Acrópolis, Atenas', 'Grecia', 'GR', 37.97155, 23.7274, 13056, 'b/b8/Athens-acropolis-east-end-2023-05-panorama.jpg', 'Fuzheado', 'CC BY-SA 4.0', 'El Partenón ha sido templo, iglesia, mezquita y polvorín.'],
  ['singapur', 'Marina Bay, Singapur', 'Singapur', 'SG', 1.2851, 103.85776, 8192, '6/65/Singapore_Marina_Bay_Aerial.jpg', 'Omar David Sandoval Sida', 'CC BY-SA 4.0', 'El hotel de las tres torres tiene una piscina en la azotea, en el piso 57.'],
  ['cusco', 'Plaza de Armas, Cusco', 'Perú', 'PE', -13.51655, -71.97824, 5660, '1/1d/Actual_catedra%C4%BA_del_Cusco%2C_Plaza_de_armas.jpg', 'Johnattan Rupire', 'CC BY-SA 4.0', 'Fue la capital de los incas y está a unos 3.400 metros de altura.'],
  ['tallin', 'Plaza del Ayuntamiento, Tallin', 'Estonia', 'EE', 59.43742, 24.74515, 6912, 'e/e0/Mapillary_%28189116106394446%2C_47Mi1XzAVVXfmUTnM9hB7g%29_%28vlivyur%29_2018-07-20_17H52M06S000.jpg', 'vlivyur', 'CC BY-SA 4.0', 'El ayuntamiento es gótico y tiene más de seis siglos.'],
  ['brujas', 'Plaza Mayor, Brujas', 'Bélgica', 'BE', 51.20896, 3.22487, 5760, '8/8d/Mapillary_%28Up1EB3ltOsG06beDiZ7IHy%29_%28imaginaire%29_2024-09-16_06H21M11S000.jpg', 'imaginaire', 'CC BY-SA 4.0', 'Para subir a la torre hay 366 escalones.'],
  ['niza', 'Plaza Masséna, Niza', 'Francia', 'FR', 43.69618, 7.27076, 5760, 'f/f5/Mapillary_%28478700414526081%2C_ULPY6O7by5lurjpK0RCTHw%29_%28annekaro%29_2024-06-18_15H35M31S000.jpg', 'annekaro', 'CC BY-SA 4.0', 'El suelo de la plaza es un enorme tablero de ajedrez.'],
  ['toledo', 'Alcázar de Toledo', 'España', 'ES', 39.85759, -4.01919, 6432, '5/50/Alcazar_de_Toledo_y_Academia_de_Infanter%C3%ADa.jpg', 'Galopax', 'CC BY-SA 4.0', 'Hoy es el Museo del Ejército.'],
  ['viena', 'Plaza de San Esteban, Viena', 'Austria', 'AT', 48.20898, 16.37302, 6720, 'f/f3/2023-Mai-20_15h52min_Wien_Stephansplatz_Ecke_Schulerstra%C3%9Fe_Rotenturmgasse_Fiaker_Polizeiauto_Schild_Don%27t_look_up_am_Steffl.jpg', 'DrTrumpet', 'CC BY-SA 4.0', 'El tejado de la catedral tiene unas 230.000 tejas de colores.'],
  ['varanasi', 'Calles de Varanasi', 'India', 'IN', 25.30876, 83.00658, 5760, '4/48/Mapillary_%28skysign%29_2026-02-18_03H44M48S758_%282105472230242691_at_HKDsNAl2bxTtPujqrQ1Vef%29.jpg', 'skysign', 'CC BY-SA 4.0', 'Es una de las ciudades habitadas más antiguas del mundo, junto al Ganges.'],
  ['neuschwanstein', 'Castillo de Neuschwanstein', 'Alemania', 'DE', 47.56056, 10.74812, 16000, '7/7d/Schwangau_Panorama.jpg', 'Simon Waldherr', 'CC BY-SA 4.0', 'Inspiró el castillo de la Bella Durmiente de Disneyland.'],
  ['palermo', 'Quattro Canti, Palermo', 'Italia', 'IT', 38.11572, 13.36137, 19604, '9/90/Quattro_canti_%E2%80%93_Panorama_%28Andreas_Mischok_via_Poly_Haven%29.jpg', 'Andreas Mischok', 'CC0', 'Cada esquina tiene su fachada barroca, una por cada barrio antiguo.'],
  ['dresde', 'Plaza del Teatro, Dresde', 'Alemania', 'DE', 51.05362, 13.73596, 8192, '0/0f/Dresden_square_%E2%80%93_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg', 'Greg Zaal', 'CC0', 'El centro quedó arrasado en 1945 y se reconstruyó piedra a piedra.'],
  ['gendarmen', 'Gendarmenmarkt, Berlín', 'Alemania', 'DE', 52.51363, 13.39252, 16384, 'd/d2/Konzerthaus_%E2%80%93_Panorama_%28Greg_Zaal_via_Poly_Haven%29.jpg', 'Greg Zaal', 'CC0', 'La sala de conciertos tiene a los lados dos iglesias casi gemelas.'],
  ['alcatraz', 'Alcatraz, San Francisco', 'Estados Unidos', 'US', 37.82627, -122.4224, 8704, '2/29/Alcatraz_360%C2%B0_%2824649255286%29.jpg', 'Stig Nygaard', 'CC BY 2.0', 'La cárcel cerró en 1963, y por ella pasó Al Capone.'],
  ['gullfoss', 'Cascada de Gullfoss', 'Islandia', 'IS', 64.32618, -20.12431, 5760, 'a/ab/Gullfoss_Waterfall_Iceland_360_degree_panorama_2026-02-06_09-25-21_1.jpg', 'G. Edward Johnson', 'CC BY 4.0', 'Su nombre quiere decir «cascada dorada».'],
  ['helsinki', 'Estadio Olímpico, Helsinki', 'Finlandia', 'FI', 60.18664, 24.92667, 16384, 'd/d5/Helsingin_olympiastadion_360%C2%B0_2020-08-12.jpg', 'Joneikifi', 'CC BY-SA 4.0', 'Era para los Juegos de 1940, que la guerra retrasó hasta 1952.'],
  ['bergen', 'Puerto de Bergen', 'Noruega', 'NO', 60.39629, 5.32479, 5760, '7/79/Mapillary_%285LSeGxRnpN3Ozy46maZvUo%29_%28catoandersen%29_2021-08-19_09H21M05S000.jpg', 'catoandersen', 'CC BY-SA 4.0', 'Sus viejas casas de madera son Patrimonio de la Humanidad.'],
  ['sanpeter', 'Plaza del Palacio, San Petersburgo', 'Rusia', 'RU', 59.93909, 30.31649, 5376, '0/0a/Palace_Square_2016-03_1459029731.jpg', 'Artyom Svetlov', 'CC BY 4.0', 'La columna pesa unas 600 toneladas y se aguanta solo por su peso.'],
  ['namibia', 'Bosque de kokerbooms, Keetmanshoop', 'Namibia', 'NA', -26.4808, 18.24358, 5376, '8/88/RK_1910_R0010737_Pano_Quiver_Tree_Forest.jpg', 'Reinhard Kraasch', 'CC BY-SA 4.0', 'No son árboles, sino aloes gigantes.'],
  ['paranal', 'Observatorio Paranal, Atacama', 'Chile', 'CL', -24.6272, -70.4044, 12110, '8/8e/Sunset_on_Cerro_Paranal_%28ESO_Paranal_360_Marcio_Cabral_Chile_08-CC%29.jpg', 'M. Cabral/ESO', 'CC BY 4.0', 'El desierto de Atacama tiene uno de los cielos más limpios del mundo.'],
  ['maunakea', 'Cima del Mauna Kea, Hawái', 'Estados Unidos', 'US', 19.8238, -155.469, 12880, 'c/cd/Gemini_North_Sunset_360_Panorama_%282022_04_01_Gemini_North_360_Sunset2-CC%29.jpg', 'Gemini Observatory/NOIRLab/NSF/AURA/P. Horálek', 'CC BY 4.0', 'Medido desde el fondo del mar, es más alto que el Everest.'],
  ['dakar', 'Playa de Ouakam, Dakar', 'Senegal', 'SN', 14.71017, -17.48855, 5888, '8/8c/Plage_de_Ouakam_%C3%A0_Dakar.jpg', 'Tbo47', 'CC BY 4.0', 'Dakar está en la punta más al oeste de África.'],
  ['siargao', 'Playa de Magpupungko, Siargao', 'Filipinas', 'PH', 9.87562, 126.11839, 7680, 'a/a9/Magpupungko_beach_area_02_spherical_360-degree_08-23-2017.jpg', 'theinstantmatrix', 'CC0', 'Con la marea baja salen piscinas naturales entre las rocas.'],
  ['phnompenh', 'El Mekong en Phnom Penh', 'Camboya', 'KH', 11.56455, 104.93413, 8192, 'd/d2/360%C2%B0_Chroy_Changvar_Nov_2022.jpg', 'Kiensvay', 'CC0', 'Aquí llega el río Tonlé Sap, que cada año cambia de sentido.'],
  ['dingle', 'Península de Dingle', 'Irlanda', 'IE', 52.11889, -10.24874, 8192, '9/93/2019-07-20-Dingle_Peninsula-0667.jpg', 'Superbass', 'CC BY-SA 4.0', 'Es una de las zonas donde aún se habla irlandés.'],
  ['coral', 'Gran Barrera de Coral', 'Australia', 'AU', -23.445, 151.915, 9500, '8/8c/Heron_Bommie_SVII.jpg', 'Underwater Earth / XL Catlin Seaview Survey', 'CC BY-SA 3.0', 'Mide más de 2.300 kilómetros y se ve desde el espacio.'],
  ['hanoi', 'Barrio antiguo, Hanói', 'Vietnam', 'VN', 21.03241, 105.85227, 4096, '6/62/Mapillary_%28993122905292042%2C_Yh9tzqFokRmQsaAUdPGJT0%29_%28bemaps_hn_kien%29_2023-09-19_11H06M58S663.jpg', 'bemaps_hn_kien', 'CC BY-SA 4.0', 'En la ciudad hay varios millones de motos.'],
  ['hongkong', 'Kowloon, Hong Kong', 'China', 'CN', 22.31388, 114.18816, 8000, '2/24/Yuk_Shing_Street_and_Kai_Ming_Street_-_Mapillary_%28295142102290806%29.jpg', 'tokwawan', 'CC BY-SA 4.0', 'Es una de las zonas con más gente por metro cuadrado del mundo.'],
  ['erevan', 'Plaza de la República, Ereván', 'Armenia', 'AM', 40.17842, 44.51364, 6528, '1/1c/360_Panorama_-_New_Year_decorations_in_front_of_National_Gallery_Building_of_Armenia%2C_Yeravan_2022.jpg', 'Aleksey Chalabyan', 'CC BY-SA 4.0', 'Son las luces de Año Nuevo, la gran fiesta del país.'],
  ['amalfi', 'Costa Amalfitana', 'Italia', 'IT', 40.60842, 14.52831, 6720, '5/5d/Italien_360%C2%B0_Panorama_2022_Amalfik%C3%BCste.jpg', 'DrTrumpet', 'CC BY 3.0', 'La carretera va tallada en el acantilado.'],
  ['salzburgo', 'Casco antiguo, Salzburgo', 'Austria', 'AT', 47.79808, 13.04368, 7680, 'a/a9/Mapillary_%28osmplus_org%29_2026-01-03_14H03M34S000_%282697394457279497_at_JnhAUHBfeQtVjzdlO96y57%29.jpg', 'osmplus_org', 'CC BY-SA 4.0', 'Aquí nació Mozart, en 1756.'],
  ['sofia', 'Catedral de Alejandro Nevski, Sofía', 'Bulgaria', 'BG', 42.69599, 23.33146, 7680, 'c/cc/Mapillary_%281758929715501216%2C_A7jDtvF5rPSIedV8Zx0GYq%29_%28mapconcierge%29_2025-06-28_11H15M34S521.jpg', 'mapconcierge', 'CC BY-SA 4.0', 'Las cúpulas están recubiertas de pan de oro.'],
  ['estambul', 'Barrio de Şişli, Estambul', 'Turquía', 'TR', 41.04415, 28.98485, 5760, 'e/e6/Mapillary_%280ZGi8UCLY6TblqMo3s91yz%29_%28ademturkmen%29_2021-12-11_11H40M58S000.jpg', 'ademturkmen', 'CC BY-SA 4.0', 'La ciudad tiene un pie en Europa y otro en Asia.'],
  ['simonstown', 'Puerto de Simon’s Town', 'Sudáfrica', 'ZA', -34.19203, 18.43281, 16384, 'f/f0/Simons_town_harbour_%E2%80%93_Panorama_%28Greg_Zaal_and_Rico_Cilliers_via_Poly_Haven%29.jpg', 'Greg Zaal y Rico Cilliers', 'CC0', 'Al lado vive una colonia de pingüinos africanos.'],
];
export const PLACES = RAW.map(([k, n, c, cc, la, lo, w, u, by, lic, fact]) => ({ k, n, c, cc, la, lo, w, u, by, lic, fact })), BY = Object.fromEntries(PLACES.map(p => [p.k, p]));
const UP = 'https://upload.wikimedia.org/wikipedia/commons/';
// Tamaños: 1920 (primera carga), 3840 (nítida) y 0 (original, solo para la tele)
export const photoURL = (k, w) => { const p = BY[k]; return p && (w ? `${UP}thumb/${p.u}/${w}px-${p.u.slice(5)}` : UP + p.u); };
const R = Math.PI / 180;
export const km = (a, b, c, d) => { const x = Math.sin((c - a) * R / 2) ** 2 + Math.cos(a * R) * Math.cos(c * R) * Math.sin((d - b) * R / 2) ** 2; return 12742 * Math.asin(Math.min(1, Math.sqrt(x))); };
export const score = d => d == null ? 0 : Math.min(5000, Math.round(5000 * Math.exp(-Math.max(0, d - 25) / 2000)));
export const dtxt = d => d < 1 ? 'en el sitio exacto' : `a ${nf(d < 100 ? Math.round(d) : Math.round(d / 10) * 10)} km`;
export const nf = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, n < 1e4 ? '' : MIL);
// Cinco sitios de países distintos, gastando la bolsa para no repetir entre partidas
export const fresh = seen => { const a = PLACES.map(p => p.k).filter(k => !seen?.includes(k)); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
export function pick(bag, rnd = Math.random) {
  const out = [], cc = new Set(), fill = () => { const a = PLACES.map(p => p.k).filter(k => !out.includes(k) && !bag.includes(k)); for (let i = a.length - 1; i > 0; i--) { const j = rnd() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } bag.push(...a); };
  while (out.length < N) { let i = bag.findIndex(k => BY[k] && !cc.has(BY[k].cc)); if (i < 0) { fill(); i = bag.findIndex(k => BY[k] && !cc.has(BY[k].cc)); } const k = bag.splice(i, 1)[0]; cc.add(BY[k].cc); out.push(k); }
  return out;
}
const fin = (v, a, b) => Math.max(a, Math.min(b, Number.isFinite(+v) ? +v : 0));

// Árbitro: abre y cierra cada sitio, guarda las chinchetas y mide las distancias
export class GeoCore {
  static LOOK = LOOK; static BY = BY; static SHOW = SHOW;
  constructor({ ids, bots = [], places, startAt, now, emit, keep, save }) {
    Object.assign(this, { places, startAt, now, emit, save, bots: new Set(bots) }); this.traps = new Map(); this.look = this.constructor.LOOK; this.k = new Map(ids.map((id, i) => [id, { id, km: [], ms: [], g: null, ok: false, skill: (i * .618 + .3) % 1, fin: 0 }]));
    if (keep) { this.i = keep.i; this.ph = keep.ph; this.from = keep.from; this.until = keep.until; for (const [id, a, b, g, ok] of keep.k) { const e = this.k.get(id); if (e) Object.assign(e, { km: a, ms: b, g, ok }); } } else { this.i = 0; this.ph = 'look'; this.from = startAt; this.until = startAt + this.look; }
    this.plan();
  }
  dump() { return { i: this.i, ph: this.ph, from: this.from, until: this.until, k: [...this.k.values()].map(e => [e.id, e.km, e.ms, e.g, e.ok]) }; }
  get P() { return this.constructor.BY[this.places[this.i]]; }
  // Los bots responden solos: unos saben geografía y otros señalan cualquier cosa
  plan() { for (const id of this.bots) { const e = this.k.get(id); if (!e || e.ok) continue; const p = Math.random() < .3 + e.skill * .6 ? this.P : PLACES[Math.random() * PLACES.length | 0], s = (1.2 - e.skill) * 9 * Math.random(), a = Math.random() * 6.3; e.at = this.from + 6000 + Math.random() * 22000; e.pg = [fin(p.la + Math.sin(a) * s, -55, 75), p.lo + Math.cos(a) * s]; } }
  pos() {}
  handle(id, m) {
    const e = this.k.get(id); if (!e || m.t !== 'pin' || m.i !== this.i || this.ph !== 'look' || e.ok || this.now() < this.from) return; const g = this.read(m); if (!g) return;
    e.g = g; if (m.ok) { e.ok = true; e.at2 = this.now(); this.dirty = true; }
  }
  read(m) { return [+fin(m.la, -85, 85).toFixed(4), +((((fin(m.lo, -1e4, 1e4) + 180) % 360) + 360) % 360 - 180).toFixed(4)]; }
  pts(d) { return score(d); }
  tot(e) { return e.km.reduce((a, d) => a + this.pts(d), 0); }
  order() { return [...this.k.values()].sort((a, b) => this.tot(b) - this.tot(a) || a.ms.reduce((x, y) => x + y, 0) - b.ms.reduce((x, y) => x + y, 0)); }
  // Durante la búsqueda solo se cuenta quién ha contestado; las chinchetas se enseñan al cerrar
  snap(all) { const n = this.now(); if (!all && !this.dirty && n - (this.ls || 0) < 1000) return null; this.ls = n; this.dirty = false; const s = { t: 's', T: n, i: this.i, ph: this.ph, from: this.from, until: this.until, k: [...this.k.values()].filter(e => e.ok || this.ph === 'show').map(e => e.id) }; if (this.ph === 'show') s.g = [...this.k.values()].filter(e => e.g).map(e => [e.id, ...e.g, +e.km[this.i].toFixed(this.dec ?? 1)]); return s; }
  err(g, p) { return km(...g, p.la, p.lo); }
  close() { const p = this.P; for (const e of this.k.values()) { if (!e.g && this.bots.has(e.id)) e.g = e.pg; while (e.km.length < this.i) { e.km.push(null); e.ms.push(this.look); } e.km[this.i] = e.g ? this.err(e.g, p) : null; e.ms[this.i] = e.ok && e.at2 ? e.at2 - this.from : this.look; } }
  over(now, live) {
    if (this.ph === 'look') {
      for (const id of this.bots) { const e = this.k.get(id); if (e && !e.ok && e.at && now > e.at) { e.g = e.pg; e.ok = true; e.at2 = now; this.dirty = true; } }
      const L = [...this.k.values()], hum = L.filter(e => !this.bots.has(e.id)), W = (hum.length ? hum : L).filter(e => !e.ok && (this.bots.has(e.id) || live(e.id)));
      if (now > this.from + 3000 && !W.length) this.until = Math.min(this.until, now + 900);
      if (now >= this.until + (W.length ? 400 : 0)) { this.close(); this.ph = 'show'; this.from = now; this.until = now + this.constructor.SHOW; this.dirty = true; this.save?.(); }
    } else if (now >= this.until) { if (this.i >= this.places.length - 1) return true; this.i++; this.ph = 'look'; this.from = now + 700; this.until = this.from + this.look; for (const e of this.k.values()) { e.g = null; e.ok = false; e.at = e.at2 = 0; } this.plan(); this.dirty = true; this.save?.(); }
    return false;
  }
  result() {
    if (this.ph === 'look' && [...this.k.values()].some(e => e.g)) this.close(); // si se corta a medias, cuenta lo marcado
    const V = e => e.km.filter(d => d != null), n = Math.max(1, ...[...this.k.values()].map(e => e.km.length)), pc = e => Math.round(this.tot(e) / (50 * n)), sm = a => a.reduce((x, y) => x + y, 0);
    return { rows: this.order().map(e => ({ id: e.id, ok: V(e).length > 0, n: `${pc(e)} %`, txt: `${pc(e)} % de puntería`, dl: 'Error en cada sitio', dist: e.km.map(d => d == null ? 'sin marcar' : `${nf(d < 100 ? d : Math.round(d / 10) * 10)} km`) })), last: 'Que otro conduzca a la vuelta',
      pool: [['Chincheta de oro', 'Clavó # a menos de 100 km', e => V(e).filter(d => d < 100).length, 1, v => v === 1 ? 'un sitio' : `${v} sitios`], ['Brújula rota', 'Falló un sitio por # km', e => Math.round(Math.max(0, ...V(e))), 7000, nf], ['Taxista nato', 'Contestó en # segundos de media', e => V(e).length === n && n > 1 ? 60 - sm(e.ms) / n / 1000 : 0, 25, v => Math.round(60 - v)], ['Hasta el último segundo', 'Se lo pensó # segundos de media', e => V(e).length ? Math.round(sm(e.ms) / e.ms.length / 1000) : 0, 25], ['Kilómetros gratis', '# km de error entre todos los sitios', e => Math.round(sm(V(e))), 12000, nf]] };
  }
}
