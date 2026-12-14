import { useMemo, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

const countryImages = {
  Bangladesh:
    "https://cdn.rtvonline.com/media/images/2023/01/02/image-205675-1672676300.jpg",
  China:
    "https://rs-menus-api.roocdn.com/images/ffe4b667-e32a-4ff4-9ebf-ec3442207a5a/image.jpeg",
  Thailand:
    "https://kampatour.com/pic/blog/images/thailand%20culture%20%288%29.jpg",
  Italy:
    "https://tb-static.uber.com/prod/image-proc/processed_images/2103dfc1952977747c3a1a1d355fe7d8/c67d558c633281f9c71fc6a90ef470ae.jpeg",
  Japan: "https://japanfoodfinder.com/japanese_food_cuisine_montage.jpg",
  India:
    "https://images.news18.com/static-bengali/uploads/2026/04/1775556287_image-2026-04-41d4ce371cdcba84cf57a4845dbd824f.jpg?height=620&impolicy=website&width=827",
};

// Individual food photos supplied for the 24 article cards.
// Country images remain the fallback if an individual photo cannot load.
const foodImageMap = {
  // Bangladesh
  "Kachchi Biryani": "https://i.ibb.co/kDwG2Ww/Kachchi-biryani.png",
  "Kala Bhuna": "https://i.ibb.co.com/sv58WGZL/Kala-Bhuna.jpg",
  "Ilish Bhapa": "https://i.ibb.co.com/WWTPy38N/Ilish-Bhapa.jpg",
  Fuchka: "https://i.ibb.co.com/hQ4HHyy/Fuchka.jpg",

  // China
  "Mapo Tofu": "https://i.ibb.co/9bF54WJ/rsz-1photo.png",
  "Peking Duck": "https://i.ibb.co.com/zTTcBwh3/Peking-Duck.jpg",
  Xiaolongbao: "https://i.ibb.co.com/cK273sns/Xiaolongbao.jpg",
  "Kung Pao Chicken": "https://i.ibb.co.com/ycsD7F91/Kung-Pao-Chicken.jpg",

  // Thailand
  "Pad Thai": "https://i.ibb.co.com/Ndrbt6xs/Pad-Thai.jpg",
  "Tom Yum Goong": "https://i.ibb.co.com/YBYFP32b/Tom-Yum-Goong.jpg",
  "Green Curry": "https://i.ibb.co.com/8nrbtz9Y/Green-Curry.jpg",
  "Mango Sticky Rice": "https://i.ibb.co/z274wKL/rsz-mango-sticky-rice.png",

  // Italy
  "Pizza Margherita": "https://i.ibb.co.com/39CHq7sx/Pizza-Margherita.jpg",
  "Spaghetti Carbonara": "https://i.ibb.co.com/CcFjwvw/Spaghetti-Carbonara.jpg",
  "Risotto alla Milanese": "https://i.ibb.co/fMj3k0B/Risotto-alla.png",
  Tiramisu: "https://i.ibb.co.com/XxPQq6y7/Tiramisu.jpg",

  // Japan
  Sushi: "https://i.ibb.co.com/Ngb4H2mt/sushi.jpg",
  Ramen: "https://i.ibb.co.com/mrJ4bMtw/Ramen.jpg",
  Tempura: "https://i.ibb.co/gJnvrq1/rsz-1tempura-platter.png",
  Takoyaki: "https://i.ibb.co.com/8LhhmTgM/Takoyaki.jpg",

  // India
  "Butter Chicken": "https://i.ibb.co.com/C3qKpv1s/Butter-Chicken.jpg",
  "Hyderabadi Biryani": countryImages.India,
  "Masala Dosa": "https://i.ibb.co.com/1GDnPXn5/Masala-Dosa.jpg",
  Samosa: "https://i.ibb.co.com/G3QfGYW8/Samosa.jpg",
};

const foodStories = [
  // BANGLADESH
  {
    id: 1,
    country: "Bangladesh",
    category: "Traditional Main Course",
    title: "Kachchi Biryani",
    subtitle: "The royal taste of Old Dhaka.",
    image: "https://i.ibb.co/kDwG2Ww/Kachchi-biryani.png",
    origin: "Old Dhaka, Bangladesh",
    taste: "Rich, aromatic, savoury and delicately spiced",
    texture: "Tender meat with fluffy, fragrant rice",
    ingredients:
      "Mutton, aromatic rice, yoghurt, potato, ghee, fried onions and whole spices.",
    description:
      "Kachchi Biryani is one of Bangladesh's most celebrated festive dishes. Unlike ordinary rice preparations, its marinated raw meat and partially prepared rice are layered together before being cooked slowly in a sealed pot. This dum-cooking technique allows the meat juices, aromatic spices and rice to develop a unified flavour.",
    story:
      "Deeply associated with Old Dhaka's food culture, Kachchi Biryani is a familiar centrepiece at weddings, family celebrations and special gatherings. Its preparation requires patience, careful seasoning and control of heat. The combination of tender meat, fragrant rice and potato makes it a distinctive part of Bangladesh's culinary identity.",
    highlights: [
      "Traditionally prepared using the dum method.",
      "Often made with mutton and aromatic rice.",
      "A popular dish at weddings and celebrations.",
    ],
  },
  {
    id: 2,
    country: "Bangladesh",
    category: "Chattogram Speciality",
    title: "Kala Bhuna",
    subtitle: "A signature taste from the port city.",
    image: countryImages.Bangladesh,
    origin: "Chattogram, Bangladesh",
    taste: "Deeply savoury, spicy and intensely aromatic",
    texture: "Slow-cooked, tender beef with a thick dark coating",
    ingredients:
      "Beef, onion, garlic, ginger, yoghurt, mustard oil and traditional spices.",
    description:
      "Kala Bhuna is a celebrated beef preparation from Chattogram. The meat is cooked slowly with onions, ginger, garlic and a carefully balanced combination of spices. Extended cooking and repeated bhuna-style frying create its characteristic dark appearance and concentrated flavour.",
    story:
      "The dish has a strong connection with Chattogram's regional food culture and is frequently associated with mezban gatherings. It is commonly enjoyed with plain rice, polao or traditional breads. Its appeal lies in the depth of flavour developed through slow cooking rather than a simple hot curry sauce.",
    highlights: [
      "A well-known speciality of Chattogram.",
      "Recognised for its dark, concentrated gravy.",
      "Often served at traditional mezban gatherings.",
    ],
  },
  {
    id: 3,
    country: "Bangladesh",
    category: "Traditional Fish Dish",
    title: "Ilish Bhapa",
    subtitle: "The unmistakable character of Bengal's national fish.",
    image: countryImages.Bangladesh,
    origin: "Bengal delta, Bangladesh",
    taste: "Mustard-rich, pungent, savoury and gently hot",
    texture: "Soft, moist fish with a creamy mustard coating",
    ingredients:
      "Hilsa fish, mustard paste, green chilli, turmeric, mustard oil and salt.",
    description:
      "Ilish Bhapa is a traditional preparation of hilsa, a fish deeply connected with Bengali food culture. The fish is coated with mustard paste, green chillies and mustard oil, then steamed gently until cooked. This technique preserves its natural richness while allowing the mustard seasoning to penetrate the flesh.",
    story:
      "Hilsa is closely associated with the rivers and waterways of Bangladesh. Ilish Bhapa is appreciated for its relatively simple preparation, which allows the fish's distinctive flavour to remain at the centre of the dish. It is commonly served with steamed rice.",
    highlights: [
      "Uses hilsa, an iconic Bengali fish.",
      "Mustard paste provides its signature flavour.",
      "Traditionally served with plain rice.",
    ],
  },
  {
    id: 4,
    country: "Bangladesh",
    category: "Street Food",
    title: "Fuchka",
    subtitle: "A crisp shell filled with a burst of tangy flavour.",
    image: countryImages.Bangladesh,
    origin: "Bangladesh",
    taste: "Tangy, spicy, sour and refreshing",
    texture: "Crisp outer shell with a soft, seasoned filling",
    ingredients:
      "Crisp puri shells, potato, chickpeas, tamarind water, coriander and spices.",
    description:
      "Fuchka is one of Bangladesh's best-loved street foods. Small, hollow and crisp shells are filled with a seasoned mixture of potato and chickpeas. They are served with a tangy tamarind-based liquid, fresh herbs and spices. Each bite combines crunch, acidity and heat.",
    story:
      "Fuchka is more than a snack; it is part of everyday urban food culture. It is commonly enjoyed at roadside stalls, markets and social gatherings. Vendors often prepare each serving individually, allowing customers to enjoy the shells immediately while they remain crisp.",
    highlights: [
      "A popular Bangladeshi street-food favourite.",
      "Combines crisp shells with tangy tamarind water.",
      "Usually prepared and served fresh.",
    ],
  },

  // CHINA
  {
    id: 5,
    country: "China",
    category: "Sichuan Cuisine",
    title: "Mapo Tofu",
    subtitle: "A bold Sichuan classic with layers of flavour.",
    image: "https://i.ibb.co/9bF54WJ/rsz-1photo.png",
    origin: "Sichuan, China",
    taste: "Spicy, savoury and aromatic",
    texture: "Soft tofu with a rich, silky sauce",
    ingredients:
      "Tofu, chilli bean paste, Sichuan pepper, garlic, ginger and minced meat.",
    description:
      "Mapo Tofu is one of the best-known dishes of Sichuan cuisine. Delicate tofu is combined with a deeply flavoured chilli-based sauce, often prepared with fermented bean paste and minced meat. Its distinctive character comes from the balance of heat, savouriness and the numbing sensation associated with Sichuan pepper.",
    story:
      "The appeal of Mapo Tofu lies in contrast: delicate tofu meets an intense, aromatic sauce. Traditionally enjoyed with steamed rice, it illustrates how regional Chinese cooking builds complexity through carefully balanced seasoning and fermented ingredients.",
    highlights: [
      "A signature dish of Sichuan cuisine.",
      "Known for its chilli and Sichuan pepper character.",
      "Traditionally served with steamed rice.",
    ],
  },
  {
    id: 6,
    country: "China",
    category: "Beijing Cuisine",
    title: "Peking Duck",
    subtitle: "A celebrated Chinese dish known for its delicate crispness.",
    image: countryImages.China,
    origin: "Beijing, China",
    taste: "Savoury, mildly sweet and aromatic",
    texture: "Crisp skin with tender, juicy meat",
    ingredients:
      "Duck, maltose-based glaze, pancakes, cucumber, spring onion and hoisin sauce.",
    description:
      "Peking Duck is a renowned speciality of Beijing. The duck is prepared to achieve crisp, evenly browned skin while retaining tender meat. It is commonly carved into thin slices and served with delicate pancakes, cucumber, spring onion and a savoury-sweet sauce.",
    story:
      "The dish has a long association with Chinese imperial dining and later became a recognised feature of Beijing's restaurant culture. Its preparation is valued for technique, presentation and the contrast between crisp skin, tender meat and fresh accompaniments.",
    highlights: [
      "A famous speciality associated with Beijing.",
      "Recognised for its crisp duck skin.",
      "Often served with thin pancakes and sauce.",
    ],
  },
  {
    id: 7,
    country: "China",
    category: "Dim Sum",
    title: "Xiaolongbao",
    subtitle: "Delicate steamed dumplings with a savoury surprise.",
    image: countryImages.China,
    origin: "Shanghai, China",
    taste: "Savoury, rich and gently aromatic",
    texture: "Thin, delicate wrapper with juicy filling and broth",
    ingredients:
      "Wheat flour, minced pork, ginger, spring onion, stock and seasoning.",
    description:
      "Xiaolongbao are small steamed soup dumplings associated with Shanghai and the surrounding Jiangnan region. A carefully prepared filling is wrapped in thin dough with a concentrated stock that becomes a savoury broth during steaming. The dumplings are delicate and require careful handling.",
    story:
      "These dumplings are appreciated for their craftsmanship. The wrapper must be thin enough to remain delicate while strong enough to hold the filling and broth. They are commonly served in bamboo steamers with dipping sauce and ginger.",
    highlights: [
      "A recognised Shanghai-style dumpling.",
      "Contains savoury broth inside the wrapper.",
      "Traditionally steamed in bamboo baskets.",
    ],
  },
  {
    id: 8,
    country: "China",
    category: "Sichuan Cuisine",
    title: "Kung Pao Chicken",
    subtitle: "A lively combination of chicken, chilli and peanuts.",
    image: countryImages.China,
    origin: "Sichuan, China",
    taste: "Savoury, tangy, mildly sweet and spicy",
    texture: "Tender chicken with crunchy peanuts",
    ingredients:
      "Chicken, dried chillies, peanuts, Sichuan pepper, soy sauce, vinegar and sugar.",
    description:
      "Kung Pao Chicken is a well-known stir-fried dish featuring diced chicken, dried chillies and peanuts. Its sauce combines savoury, sweet and sour elements, while Sichuan pepper can add a gentle tingling sensation. The ingredients are cooked quickly to preserve their texture.",
    story:
      "The dish is associated with Sichuan cooking and has become popular internationally. Different regions and restaurants adapt its seasoning, but the contrast between tender chicken, crunchy peanuts and aromatic chilli remains central to its identity.",
    highlights: [
      "A popular Sichuan-style stir-fry.",
      "Combines chicken with roasted peanuts.",
      "Balances savoury, sweet and tangy flavours.",
    ],
  },

  // THAILAND
  {
    id: 9,
    country: "Thailand",
    category: "Thai Street Food",
    title: "Pad Thai",
    subtitle: "A celebrated noodle dish balancing four dimensions of flavour.",
    image: countryImages.Thailand,
    origin: "Thailand",
    taste: "Sweet, sour, salty and gently spicy",
    texture: "Soft rice noodles with crisp vegetables and peanuts",
    ingredients:
      "Rice noodles, egg, tofu or shrimp, tamarind, fish sauce, palm sugar and peanuts.",
    description:
      "Pad Thai is a famous Thai stir-fried noodle dish. Rice noodles are cooked with egg, tofu or seafood and seasoned with a sauce that balances tamarind's acidity, palm sugar's sweetness and the savoury depth of fish sauce. Crushed peanuts and fresh lime complete the dish.",
    story:
      "Pad Thai became a recognisable part of modern Thai food culture and is now served in restaurants and street stalls around the world. Its appeal comes from the careful balance of contrasting flavours and the flexibility to include different proteins and vegetables.",
    highlights: [
      "A widely recognised Thai noodle dish.",
      "Tamarind provides its characteristic tang.",
      "Often finished with lime and crushed peanuts.",
    ],
  },
  {
    id: 10,
    country: "Thailand",
    category: "Thai Soup",
    title: "Tom Yum Goong",
    subtitle: "A fragrant hot-and-sour soup with a fresh citrus character.",
    image: countryImages.Thailand,
    origin: "Thailand",
    taste: "Hot, sour, aromatic and savoury",
    texture: "Light broth with tender prawns and fresh herbs",
    ingredients:
      "Prawns, lemongrass, galangal, kaffir lime leaves, chilli, lime juice and fish sauce.",
    description:
      "Tom Yum Goong is a well-known Thai hot-and-sour prawn soup. Its distinctive aroma comes from lemongrass, galangal and kaffir lime leaves, while lime juice and chilli provide acidity and heat. The prawns add sweetness and a satisfying seafood character.",
    story:
      "The soup reflects the Thai preference for balancing several flavour dimensions in one preparation. It can be served as part of a shared meal alongside rice and other dishes. Regional and restaurant versions vary in richness and heat.",
    highlights: [
      "A signature Thai prawn soup.",
      "Features lemongrass, galangal and lime.",
      "Balances sourness, heat and savouriness.",
    ],
  },
  {
    id: 11,
    country: "Thailand",
    category: "Thai Curry",
    title: "Green Curry",
    subtitle: "A fragrant curry shaped by fresh herbs and coconut milk.",
    image: countryImages.Thailand,
    origin: "Thailand",
    taste: "Creamy, aromatic, herbal and spicy",
    texture: "Smooth coconut-based sauce with tender ingredients",
    ingredients:
      "Green curry paste, coconut milk, chicken or vegetables, Thai basil, aubergine and fish sauce.",
    description:
      "Thai Green Curry is prepared with green chilli-based curry paste and coconut milk. The paste commonly includes fresh herbs and aromatic ingredients, producing a fragrant sauce with noticeable heat. Chicken, vegetables or other proteins are simmered until tender.",
    story:
      "Green curry is a familiar part of Thai home cooking and restaurant menus. Its character depends on the quality of the curry paste and the balance between coconut richness, herbs and chilli. It is often served with steamed jasmine rice.",
    highlights: [
      "Made with green chilli-based curry paste.",
      "Coconut milk gives the sauce its richness.",
      "Often served with jasmine rice.",
    ],
  },
  {
    id: 12,
    country: "Thailand",
    category: "Thai Dessert",
    title: "Mango Sticky Rice",
    subtitle: "A beautiful harmony of tropical sweetness and coconut.",
    image: "https://i.ibb.co/z274wKL/rsz-mango-sticky-rice.png",
    origin: "Thailand",
    taste: "Sweet, creamy and gently fragrant",
    texture: "Soft, tender and pleasantly sticky",
    ingredients:
      "Glutinous rice, ripe mango, coconut milk, sugar and a little salt.",
    description:
      "Mango Sticky Rice, known as Khao Niao Mamuang, is a much-loved Thai dessert. It pairs glutinous rice with ripe mango and a sweet coconut-based sauce. The combination creates a pleasing contrast between the fruit's freshness and the rice's rich, creamy character.",
    story:
      "This dessert is especially associated with Thailand's mango season. Its appeal is uncomplicated: naturally sweet fruit, tender sticky rice and coconut come together in a presentation that is both colourful and satisfying.",
    highlights: [
      "A celebrated Thai dessert.",
      "Combines ripe mango with glutinous rice.",
      "Coconut sauce adds richness and aroma.",
    ],
  },

  // ITALY
  {
    id: 13,
    country: "Italy",
    category: "Neapolitan Cuisine",
    title: "Pizza Margherita",
    subtitle: "A timeless Italian classic built on simple ingredients.",
    image: countryImages.Italy,
    origin: "Naples, Italy",
    taste: "Savoury, lightly acidic and aromatic",
    texture: "Soft, airy crust with a tender centre",
    ingredients: "Pizza dough, tomato, mozzarella, fresh basil and olive oil.",
    description:
      "Pizza Margherita is one of Italy's most recognisable dishes. A carefully prepared dough is topped with tomato, mozzarella and fresh basil before being baked at high heat. Its appeal comes from the quality and balance of a small number of ingredients.",
    story:
      "The pizza is strongly associated with Naples, where traditional pizza-making techniques remain an important part of local food culture. Its simple topping allows the crust, tomato and cheese to remain clearly identifiable.",
    highlights: [
      "Associated with Naples and Neapolitan pizza.",
      "Uses tomato, mozzarella and fresh basil.",
      "A recognised example of Italian simplicity.",
    ],
  },
  {
    id: 14,
    country: "Italy",
    category: "Italian Pasta",
    title: "Spaghetti Carbonara",
    subtitle: "A Roman pasta classic with a silky, savoury sauce.",
    image: countryImages.Italy,
    origin: "Rome, Italy",
    taste: "Rich, savoury and peppery",
    texture: "Silky sauce coating firm pasta",
    ingredients:
      "Spaghetti, egg yolks, Pecorino Romano, guanciale and black pepper.",
    description:
      "Spaghetti Carbonara is a traditional Roman pasta preparation. Its sauce is created by combining eggs, hard cheese and the rendered fat from cured pork, producing a creamy texture without requiring cream in the traditional version. Black pepper gives the dish its characteristic finish.",
    story:
      "Carbonara demonstrates how Italian cooking can produce a deeply satisfying meal from a limited ingredient list. Timing is important: the pasta's heat helps create a smooth sauce, while excessive heat can scramble the eggs.",
    highlights: [
      "A classic associated with Rome.",
      "Traditionally made without cream.",
      "Egg and cheese create its silky sauce.",
    ],
  },
  {
    id: 15,
    country: "Italy",
    category: "Northern Italian Cuisine",
    title: "Risotto alla Milanese",
    subtitle: "The elegance of Italian cooking in a golden bowl.",
    image: "https://i.ibb.co/fMj3k0B/Risotto-alla.png",
    origin: "Milan, Italy",
    taste: "Rich, buttery and delicately savoury",
    texture: "Creamy with a tender, distinct rice texture",
    ingredients:
      "Risotto rice, saffron, stock, butter, onion and Parmigiano-Reggiano.",
    description:
      "Risotto alla Milanese is a celebrated speciality from Milan. Its recognisable golden colour comes from saffron, while the gradual addition of warm stock helps the rice release starch and develop its characteristic creamy consistency. It is a dish where technique and ingredient quality matter as much as flavour.",
    story:
      "Unlike rice dishes prepared by simply boiling or steaming, risotto is cooked gradually with warm stock added in stages. The result is a smooth, cohesive dish that remains rich in texture without losing the identity of the rice grains.",
    highlights: [
      "A traditional speciality of Milan.",
      "Saffron gives it its golden appearance.",
      "Known for its carefully developed creamy texture.",
    ],
  },
  {
    id: 16,
    country: "Italy",
    category: "Italian Dessert",
    title: "Tiramisu",
    subtitle: "Layers of coffee, cream and delicate sweetness.",
    image: countryImages.Italy,
    origin: "Italy",
    taste: "Coffee-forward, sweet and gently bittersweet",
    texture: "Soft sponge layers with a light, creamy filling",
    ingredients:
      "Savoiardi biscuits, espresso, mascarpone, eggs, sugar and cocoa powder.",
    description:
      "Tiramisu is a popular Italian dessert made by layering coffee-soaked savoiardi biscuits with a mascarpone-based cream. A dusting of cocoa powder provides a gentle bitterness that balances the sweetness and richness of the filling.",
    story:
      "The dessert became internationally recognised as an expression of Italian café and pastry culture. Its appeal depends on the contrast between coffee-soaked biscuits, airy cream and cocoa. It is commonly chilled before serving so the layers can settle.",
    highlights: [
      "A widely loved Italian dessert.",
      "Coffee is central to its flavour.",
      "Mascarpone gives the filling its creamy character.",
    ],
  },

  // JAPAN
  {
    id: 17,
    country: "Japan",
    category: "Japanese Cuisine",
    title: "Sushi",
    subtitle: "A refined expression of balance, freshness and technique.",
    image: countryImages.Japan,
    origin: "Japan",
    taste: "Clean, delicate, savoury and gently tangy",
    texture: "Tender rice with carefully prepared seafood or vegetables",
    ingredients:
      "Seasoned sushi rice, seafood or vegetables, nori, rice vinegar and wasabi.",
    description:
      "Sushi is a broad family of Japanese dishes centred on vinegared rice. It may be paired with raw or cooked seafood, vegetables and other ingredients. Nigiri, maki and temaki are among its familiar forms, each offering a different balance of rice, filling and presentation.",
    story:
      "Sushi reflects a culinary tradition that values ingredient quality, precision and presentation. Modern sushi restaurants offer both traditional preparations and contemporary interpretations, while the basic importance of properly seasoned rice remains consistent.",
    highlights: [
      "Centred on seasoned vinegared rice.",
      "Includes nigiri, maki and other styles.",
      "Values freshness and careful preparation.",
    ],
  },
  {
    id: 18,
    country: "Japan",
    category: "Japanese Noodle Soup",
    title: "Ramen",
    subtitle: "A comforting bowl built around broth, noodles and toppings.",
    image: countryImages.Japan,
    origin: "Japan",
    taste: "Savoury, deeply flavoured and varied by broth style",
    texture: "Springy noodles with a rich or light broth",
    ingredients:
      "Wheat noodles, broth, soy sauce or miso, pork or chicken, egg and spring onion.",
    description:
      "Ramen is a popular Japanese noodle soup with many regional styles. Its defining components are noodles, broth and toppings. Broth may be based on pork, chicken, seafood or vegetables, while seasonings such as miso, soy sauce or salt create different flavour profiles.",
    story:
      "Ramen has developed into a major part of Japanese everyday dining. Different cities and restaurants are known for distinctive broth styles and toppings. A well-made bowl depends on the relationship between noodle texture, broth depth and seasoning.",
    highlights: [
      "A popular Japanese noodle soup.",
      "Available in many regional styles.",
      "Broth and noodle quality shape the final dish.",
    ],
  },
  {
    id: 19,
    country: "Japan",
    category: "Japanese Cooking",
    title: "Tempura",
    subtitle: "Light, crisp and beautifully presented Japanese cooking.",
    image: "https://i.ibb.co/gJnvrq1/rsz-1tempura-platter.png",
    origin: "Japan",
    taste: "Delicate, savoury and lightly seasoned",
    texture: "A crisp, delicate coating with a tender centre",
    ingredients:
      "Seafood or vegetables, flour, cold water, egg and dipping sauce.",
    description:
      "Tempura is a well-known Japanese cooking style in which seafood and vegetables are coated in a light batter and fried. The aim is not a heavy crust, but a delicate crispness that allows the natural character of the ingredients to remain noticeable.",
    story:
      "Good tempura is appreciated for its lightness and careful preparation. The pieces are commonly served soon after frying, often with a dipping sauce. A platter offers variety in shape, texture and flavour while retaining the simplicity associated with Japanese presentation.",
    highlights: [
      "A recognised Japanese culinary tradition.",
      "Prepared with a light batter.",
      "Often served with a dipping sauce.",
    ],
  },
  {
    id: 20,
    country: "Japan",
    category: "Japanese Street Food",
    title: "Takoyaki",
    subtitle: "Golden, savoury bites from the streets of Osaka.",
    image: countryImages.Japan,
    origin: "Osaka, Japan",
    taste: "Savoury, umami-rich and slightly sweet",
    texture: "Soft centre with a lightly crisp exterior",
    ingredients:
      "Octopus, wheat-flour batter, dashi, spring onion, pickled ginger and takoyaki sauce.",
    description:
      "Takoyaki are small, round savoury snacks prepared in a specially shaped pan. A wheat-flour batter containing pieces of octopus is cooked into golden spheres and finished with sauce, mayonnaise, seaweed and bonito flakes.",
    story:
      "Takoyaki is closely associated with Osaka's street-food culture. Vendors prepare the balls in rows, turning them repeatedly to achieve their characteristic shape. They are usually served hot and are enjoyed as a snack or casual meal.",
    highlights: [
      "A well-known street food from Osaka.",
      "Features pieces of octopus in a soft batter.",
      "Finished with savoury sauce and toppings.",
    ],
  },

  // INDIA
  {
    id: 21,
    country: "India",
    category: "North Indian Cuisine",
    title: "Butter Chicken",
    subtitle: "A rich and comforting curry with a creamy tomato base.",
    image: countryImages.India,
    origin: "Delhi, India",
    taste: "Mildly spiced, buttery, tangy and savoury",
    texture: "Tender chicken in a smooth, creamy sauce",
    ingredients:
      "Chicken, tomato, butter, cream, yoghurt, ginger, garlic and garam masala.",
    description:
      "Butter Chicken, also known as Murgh Makhani, is a well-known North Indian curry. Chicken is cooked and combined with a tomato-based sauce enriched with butter, cream and spices. Its flavour is typically balanced rather than intensely hot, making it popular with a wide range of diners.",
    story:
      "The dish is closely associated with Delhi's restaurant culture and has become one of India's best-known culinary exports. It is often served with naan or rice, allowing the rich sauce to remain central to the meal.",
    highlights: [
      "A famous North Indian curry.",
      "Tomato, butter and cream create its signature sauce.",
      "Commonly served with naan or rice.",
    ],
  },
  {
    id: 22,
    country: "India",
    category: "Hyderabadi Cuisine",
    title: "Hyderabadi Biryani",
    subtitle: "Aromatic rice layered with spices and carefully cooked meat.",
    image: countryImages.India,
    origin: "Hyderabad, India",
    taste: "Fragrant, savoury and richly spiced",
    texture: "Separate rice grains with tender, flavourful meat",
    ingredients:
      "Basmati rice, chicken or mutton, yoghurt, saffron, fried onions, herbs and spices.",
    description:
      "Hyderabadi Biryani is a celebrated rice dish associated with Hyderabad. A traditional dum preparation layers marinated meat with partially cooked basmati rice, herbs and spices before slow cooking in a sealed vessel. The method allows the ingredients to exchange aroma and flavour.",
    story:
      "The dish reflects the culinary history of Hyderabad and the influence of royal and regional cooking traditions. Different preparations use varying techniques and seasoning, but the careful layering of rice, meat and aromatic ingredients remains central.",
    highlights: [
      "Associated with Hyderabad's culinary heritage.",
      "Often prepared using the dum method.",
      "Known for basmati rice and aromatic spices.",
    ],
  },
  {
    id: 23,
    country: "India",
    category: "South Indian Cuisine",
    title: "Masala Dosa",
    subtitle: "A crisp fermented rice crepe with a spiced potato filling.",
    image: countryImages.India,
    origin: "South India",
    taste: "Mildly tangy, savoury and aromatic",
    texture: "Crisp outer layer with a soft potato filling",
    ingredients:
      "Fermented rice and lentil batter, potato, mustard seeds, curry leaves and spices.",
    description:
      "Masala Dosa is a well-known South Indian dish made from a fermented rice-and-lentil batter. The batter is spread thinly on a hot griddle and cooked until crisp, then filled with a seasoned potato mixture. It is commonly served with coconut chutney and sambar.",
    story:
      "Dosa is a familiar part of South Indian breakfast and restaurant culture. Fermentation gives the batter its characteristic flavour and helps create a light texture. Masala Dosa combines this crisp crepe with a warmly seasoned potato filling.",
    highlights: [
      "A popular South Indian preparation.",
      "Uses a fermented rice and lentil batter.",
      "Often served with sambar and chutneys.",
    ],
  },
  {
    id: 24,
    country: "India",
    category: "Indian Street Food",
    title: "Samosa",
    subtitle: "A crisp pastry filled with a warmly spiced centre.",
    image: countryImages.India,
    origin: "Indian subcontinent",
    taste: "Savoury, aromatic and gently spicy",
    texture: "Flaky, crisp pastry with a soft filling",
    ingredients:
      "Wheat flour, potato, peas, cumin, coriander, chilli and other spices.",
    description:
      "Samosa is a popular savoury pastry found throughout India. A thin dough wrapper is folded around a seasoned filling, commonly made with potato and peas, and deep-fried until golden. Regional versions may include different vegetables, lentils or meat.",
    story:
      "Samosas are widely enjoyed as snacks, appetisers and tea-time food. They are sold by street vendors, bakeries and restaurants, often accompanied by mint chutney or tamarind sauce. Their crisp exterior and spiced centre make them a familiar part of Indian snack culture.",
    highlights: [
      "A popular Indian snack and appetiser.",
      "Commonly filled with potato and peas.",
      "Often served with chutneys.",
    ],
  },
];

const countries = [
  "All Countries",
  "Bangladesh",
  "China",
  "Thailand",
  "Italy",
  "Japan",
  "India",
];

const countryFlags = {
  Bangladesh: "🇧🇩",
  China: "🇨🇳",
  Thailand: "🇹🇭",
  Italy: "🇮🇹",
  Japan: "🇯🇵",
  India: "🇮🇳",
};

const Blog = () => {
  const [selectedCountry, setSelectedCountry] = useState("All Countries");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredStories = useMemo(() => {
    return foodStories.filter((food) => {
      const matchesCountry =
        selectedCountry === "All Countries" || food.country === selectedCountry;

      const search = searchTerm.trim().toLowerCase();

      const matchesSearch =
        !search ||
        food.title.toLowerCase().includes(search) ||
        food.country.toLowerCase().includes(search) ||
        food.category.toLowerCase().includes(search) ||
        food.description.toLowerCase().includes(search);

      return matchesCountry && matchesSearch;
    });
  }, [selectedCountry, searchTerm]);

  const scrollToStories = () => {
    document.getElementById("food-stories")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <>
      <Helmet>
        <title>Abrar's Dine | World Food Journal</title>
        <meta
          name="description"
          content="Explore 24 culinary stories from Bangladesh, China, Thailand, Italy, Japan and India. Discover food traditions, ingredients and flavours from around the world."
        />
      </Helmet>

      <main className="min-h-screen overflow-hidden bg-[#F8F6F0] text-[#252820]">
        {/* HERO */}
        <section className="relative isolate overflow-hidden bg-[#171E19]">
          <div className="absolute inset-0 -z-10 opacity-30">
            <img
              src={countryImages.Italy}
              alt=""
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[#101A14]/90" />
          </div>

          <div className="absolute -right-28 -top-28 h-96 w-96 rounded-full border border-[#D6A96B]/20" />
          <div className="absolute -right-12 -top-12 h-64 w-64 rounded-full border border-[#D6A96B]/20" />

          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:px-12">
            <div className="relative z-10 text-center lg:text-left">
              <span className="inline-flex items-center gap-3 rounded-full border border-[#D6A96B]/40 bg-white/5 px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.25em] text-[#E8C58D]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E8C58D]" />
                Abrar's Dine · World Food Journal
              </span>

              <h1 className="mt-8 font-serif text-5xl font-semibold leading-[1.08] text-white sm:text-6xl lg:text-7xl">
                A World of
                <span className="mt-2 block italic text-[#E4B879]">
                  Flavours.
                </span>
              </h1>

              <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-white/70 sm:text-base lg:mx-0">
                Travel through six culinary cultures and discover the stories
                behind 24 remarkable dishes. Explore their origins, ingredients,
                flavours and traditions — one plate at a time.
              </p>

              <div className="mt-9 flex flex-wrap justify-center gap-4 lg:justify-start">
                <button
                  onClick={scrollToStories}
                  className="rounded-full bg-[#D9A45F] px-8 py-4 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#19231B] transition hover:-translate-y-1 hover:bg-[#EBC58D]"
                >
                  Explore Food Stories →
                </button>

                <Link
                  to="/allFood"
                  className="rounded-full border border-white/35 px-8 py-4 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white transition hover:border-[#E8C58D] hover:text-[#E8C58D]"
                >
                  Explore Our Menu
                </Link>
              </div>

              <div className="mt-12 grid grid-cols-3 border-t border-white/15 pt-7">
                <div>
                  <p className="font-serif text-3xl text-[#E8C58D]">24</p>
                  <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-white/50">
                    Food Stories
                  </p>
                </div>
                <div className="border-x border-white/15">
                  <p className="font-serif text-3xl text-[#E8C58D]">06</p>
                  <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-white/50">
                    Countries
                  </p>
                </div>
                <div>
                  <p className="font-serif text-3xl text-[#E8C58D]">01</p>
                  <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-white/50">
                    Food Journey
                  </p>
                </div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -inset-3 rotate-2 rounded-[2rem] border border-[#E8C58D]/35" />

              <div className="relative overflow-hidden rounded-[1.5rem] border border-white/15 bg-white/10 p-2 shadow-2xl">
                <img
                  src={countryImages.Thailand}
                  alt="A selection of Thai cuisine"
                  className="h-[330px] w-full rounded-xl object-cover sm:h-[440px]"
                />

                <div className="absolute inset-x-2 bottom-2 rounded-b-xl bg-gradient-to-t from-black/90 via-black/45 to-transparent p-7 pt-24">
                  <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#E8C58D]">
                    A Culinary Journey
                  </span>
                  <h2 className="mt-2 font-serif text-3xl font-semibold text-white sm:text-4xl">
                    Discover the World
                  </h2>
                  <p className="mt-2 text-xs text-white/75">
                    Six countries. Twenty-four stories. Countless flavours.
                  </p>
                </div>
              </div>

              <div className="absolute -bottom-6 -left-4 hidden rounded-xl border border-[#E8C58D]/30 bg-[#24382B] px-6 py-4 shadow-xl sm:block">
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#E8C58D]">
                  Explore
                </p>
                <p className="mt-1 font-serif text-xl text-white">
                  Taste & Tradition
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* COUNTRY STRIP */}
        <section className="border-b border-[#E9E1D4] bg-white px-5 py-8">
          <div className="mx-auto max-w-6xl">
            <p className="mb-5 text-center text-[9px] font-extrabold uppercase tracking-[0.25em] text-[#9A754B]">
              Six Culinary Destinations
            </p>

            <div className="flex flex-wrap justify-center gap-x-8 gap-y-5">
              {countries.slice(1).map((country) => (
                <button
                  key={country}
                  onClick={() => {
                    setSelectedCountry(country);
                    scrollToStories();
                  }}
                  className="flex items-center gap-2 text-xs font-semibold text-[#4A5146] transition hover:text-[#B17A3E]"
                >
                  <span className="text-lg">{countryFlags[country]}</span>
                  {country}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* INTRO */}
        <section className="px-5 py-16 sm:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#A87843]">
              More Than Just Food
            </span>

            <h2 className="mt-5 font-serif text-3xl font-semibold leading-tight text-[#26372A] sm:text-5xl">
              Every Dish Has
              <span className="italic text-[#B17A3E]"> a Story.</span>
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#77786F] sm:text-base">
              Cuisine is a reflection of geography, history, tradition and
              everyday life. From the fragrant kitchens of Bangladesh to the
              delicate techniques of Japan, this collection explores how
              ingredients and cooking traditions shape the identity of a dish.
            </p>
          </div>
        </section>

        {/* FOOD STORIES */}
        <section
          id="food-stories"
          className="mx-auto max-w-[1500px] scroll-mt-10 px-5 pb-20 sm:px-8 lg:px-12 lg:pb-28"
        >
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-9 bg-[#B17A3E]" />
                <span className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#A87843]">
                  The Food Collection
                </span>
              </div>

              <h2 className="font-serif text-4xl font-semibold text-[#26372A] sm:text-5xl">
                Explore Culinary
                <span className="italic text-[#B17A3E]"> Stories.</span>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[#858477]">
                Discover the ingredients, preparation methods and cultural
                heritage behind some of the world's most recognised dishes.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search food or country..."
                className="min-w-0 rounded-full border border-[#DED6C8] bg-white px-5 py-3 text-xs outline-none transition placeholder:text-[#A09B8F] focus:border-[#B17A3E] sm:w-64"
              />

              <select
                value={selectedCountry}
                onChange={(event) => setSelectedCountry(event.target.value)}
                className="rounded-full border border-[#DED6C8] bg-white px-5 py-3 text-xs text-[#50594D] outline-none focus:border-[#B17A3E]"
              >
                {countries.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#E5DED1] pb-5">
            <p className="text-xs text-[#77786F]">
              Showing{" "}
              <strong className="text-[#29392C]">
                {filteredStories.length}
              </strong>{" "}
              food stories
            </p>

            {selectedCountry !== "All Countries" && (
              <button
                onClick={() => setSelectedCountry("All Countries")}
                className="text-[10px] font-bold uppercase tracking-[0.13em] text-[#A87843] hover:text-[#29392C]"
              >
                Clear country filter ×
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3">
            {filteredStories.map((food) => (
              <article
                key={food.id}
                className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#E8E1D6] bg-white shadow-[0_8px_35px_rgba(43,49,34,0.045)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(43,49,34,0.12)]"
              >
                {/* IMAGE */}
                <div className="relative h-[245px] overflow-hidden bg-[#EDE8DE] sm:h-[265px]">
                  <img
                    src={
                      foodImageMap[food.title] ||
                      food.image ||
                      countryImages[food.country]
                    }
                    alt={food.title}
                    loading="lazy"
                    onError={(event) => {
                      const fallback = countryImages[food.country];

                      if (event.currentTarget.src !== fallback) {
                        event.currentTarget.src = fallback;
                      } else {
                        event.currentTarget.style.display = "none";
                      }
                    }}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

                  <span className="absolute left-5 top-5 rounded-full border border-white/30 bg-[#24382B]/90 px-4 py-2 text-[9px] font-bold uppercase tracking-[0.13em] text-white backdrop-blur">
                    {food.category}
                  </span>

                  <span className="absolute bottom-5 left-5 font-serif text-4xl font-bold text-white/90">
                    {String(food.id).padStart(2, "0")}
                  </span>

                  <span className="absolute bottom-5 right-5 rounded-full bg-[#D6A05D] px-4 py-2 text-[9px] font-bold uppercase tracking-[0.12em] text-[#20291F]">
                    {countryFlags[food.country]} {food.country}
                  </span>
                </div>

                {/* DETAILS */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <span className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#A87843]">
                    Origin · {food.origin}
                  </span>

                  <h3 className="mt-3 font-serif text-2xl font-bold text-[#29392C] transition-colors group-hover:text-[#A87843]">
                    {food.title}
                  </h3>

                  <p className="mt-2 text-xs italic leading-6 text-[#A18A6B]">
                    {food.subtitle}
                  </p>

                  <p className="mt-5 text-[13px] leading-7 text-[#73766C]">
                    {food.description}
                  </p>

                  {/* INGREDIENTS */}
                  <div className="mt-6 rounded-xl bg-[#F8F5ED] p-5">
                    <h4 className="font-serif text-lg font-semibold text-[#334333]">
                      Key Ingredients
                    </h4>
                    <p className="mt-2 text-xs leading-7 text-[#77776C]">
                      {food.ingredients}
                    </p>
                  </div>

                  {/* TASTE AND TEXTURE */}
                  <div className="mt-6 space-y-4 border-t border-[#EAE4D9] pt-5">
                    <div>
                      <span className="text-[9px] font-extrabold uppercase tracking-[0.15em] text-[#A87843]">
                        Taste Profile
                      </span>
                      <p className="mt-1 text-xs leading-6 text-[#60675B]">
                        {food.taste}
                      </p>
                    </div>

                    <div>
                      <span className="text-[9px] font-extrabold uppercase tracking-[0.15em] text-[#A87843]">
                        Texture
                      </span>
                      <p className="mt-1 text-xs leading-6 text-[#60675B]">
                        {food.texture}
                      </p>
                    </div>
                  </div>

                  {/* FOOD STORY */}
                  <div className="mt-6 border-l-2 border-[#D6A05D] bg-[#FBF9F4] p-5">
                    <h4 className="font-serif text-lg font-semibold text-[#334333]">
                      Culinary Heritage
                    </h4>
                    <p className="mt-3 text-xs leading-7 text-[#77776C]">
                      {food.story}
                    </p>
                  </div>

                  {/* HIGHLIGHTS */}
                  <div className="mt-6">
                    <h4 className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-[#A87843]">
                      What Makes It Special
                    </h4>

                    <ul className="mt-3 space-y-2">
                      {food.highlights.map((highlight, index) => (
                        <li
                          key={index}
                          className="flex gap-3 text-xs leading-6 text-[#74766C]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C18A4A]" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto border-t border-[#EAE4D9] pt-6">
                    <Link
                      to="/allFood"
                      className="inline-flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#334B37] transition-all hover:gap-5 hover:text-[#A87843]"
                    >
                      Discover Our Menu
                      <span className="text-base">→</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredStories.length === 0 && (
            <div className="rounded-2xl border border-dashed border-[#D9CFBE] bg-white px-6 py-16 text-center">
              <h3 className="font-serif text-2xl font-semibold text-[#334333]">
                No Food Stories Found
              </h3>
              <p className="mt-3 text-sm text-[#858477]">
                Try another food name or select a different country.
              </p>
              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCountry("All Countries");
                }}
                className="mt-6 rounded-full bg-[#263B2D] px-7 py-3 text-[10px] font-bold uppercase tracking-[0.15em] text-white transition hover:bg-[#A87843]"
              >
                Reset Filters
              </button>
            </div>
          )}
        </section>

        {/* CTA */}
        <section className="relative mx-5 mb-16 overflow-hidden rounded-[2rem] bg-[#1C3327] px-6 py-16 text-center sm:mx-8 sm:mb-24 sm:px-12 sm:py-20">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-[#E8C78D]/15" />
          <div className="absolute -bottom-32 -left-24 h-80 w-80 rounded-full border border-[#E8C78D]/15" />

          <div className="relative z-10 mx-auto max-w-2xl">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#E8C78D]">
              Your Next Favourite Meal Awaits
            </span>

            <h2 className="mt-6 font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Discover Something
              <span className="block italic text-[#E8C78D]">
                Delicious Today.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-lg text-sm leading-8 text-white/65">
              Explore the Abrar's Dine collection and find a dish that brings a
              new flavour to your table.
            </p>

            <Link
              to="/allFood"
              className="mt-9 inline-flex items-center gap-4 rounded-full bg-[#D39A52] px-8 py-4 text-[10px] font-extrabold uppercase tracking-[0.18em] text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#E3AD68]"
            >
              Explore All Food Items
              <span className="text-lg">→</span>
            </Link>
          </div>
        </section>

        {/* FOOTER */}
        <section className="border-t border-[#E5DCCB] bg-[#F1EBDD] px-5 py-12 text-center">
          <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#A66F35]">
            Abrar's Dine · World Food Journal
          </p>

          <h2 className="mt-4 font-serif text-3xl font-semibold italic text-[#304634] sm:text-4xl">
            Good Food. Great Stories.
          </h2>

          <p className="mt-4 text-[10px] font-semibold tracking-[0.16em] text-[#8A897B]">
            CELEBRATING FOOD, CULTURE & CULINARY DISCOVERY
          </p>
        </section>
      </main>
    </>
  );
};

export default Blog;
