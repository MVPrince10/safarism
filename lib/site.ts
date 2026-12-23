// Single source of truth for store facts. Edit here, every page updates.
export const site = {
  name: "Safari Supermarket",
  legalName: "Safari Supermarket LLC",
  tagline: "Local grocer and specialty imports in Grand Rapids, MI",
  description:
    "Family-run neighborhood grocer on Burton St SE. Everyday staples plus African and international specialty imports. EBT/SNAP accepted.",
  url: "https://safarism.com",
  address: {
    street: "1324 Burton St SE",
    city: "Grand Rapids",
    state: "MI",
    zip: "49507",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=1324+Burton+St+SE+Grand+Rapids+MI+49507",
  // US Census geocoder, 2026-12-21, for the map pin in the structured data.
  geo: { lat: 42.927107, lng: -85.635386 },
  mapEmbedUrl:
    "https://www.google.com/maps?q=Safari+Supermarket,+1324+Burton+St+SE,+Grand+Rapids,+MI+49507&output=embed",
  phone: "801-915-3680",
  phoneHref: "tel:+18019153680",
  email: "uantoinette@gmail.com",
  // `schemaDays`/`opens`/`closes` feed the schema.org data: keep them equal to `days`/`time`.
  hours: [
    { days: "Monday – Friday", time: "9:30 am – 9:00 pm", schemaDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:30", closes: "21:00" },
    { days: "Saturday", time: "10:00 am – 9:00 pm", schemaDays: ["Saturday"], opens: "10:00", closes: "21:00" },
    { days: "Sunday", time: "9:30 am – 9:00 pm", schemaDays: ["Sunday"], opens: "09:30", closes: "21:00" },
  ],
  // What is on the shelves, from the store's own item list (2026-12-20). No prices: the register holds them.
  carry: [
    { name: "Flours for ugali, fufu and porridge", items: ["Cassava flour (farine de manioc)", "Corn flour (kaunga)", "Sorghum flour (amasaka)", "Millet flour (uburo)", "Akanozo composite flour", "Plantain fufu", "Peanut flour", "Sosoma"] },
    { name: "Rice, beans and peanuts", items: ["Jasmine rice, 25 lb and 50 lb bags", "Red beans", "Yellow beans", "Pinto beans", "Green peas (amashaza)", "Raw and roasted peanuts", "Ground peanuts", "Goya giant white corn"] },
    { name: "Oils, spices and seasoning", items: ["Red palm oil", "Akabanga chili oil", "Royco", "Maggi", "Pilau masala", "Chicken, beef and fish masala", "Sazón Goya", "Sunflower and olive oil"] },
    { name: "Frozen", items: ["Cassava leaves (isombe, sombe, pondu)", "Frozen cassava", "Frozen sweet potatoes", "Spinach", "Beans", "Beef and veggie sambusa"] },
    { name: "Fresh produce and bakery", items: ["Green bananas (igitoki, matoke)", "Fresh cassava leaves", "Lenga lenga (dodo)", "Corn (ibigori)", "Sweet potatoes", "Mandazi"] },
    { name: "Meat and fish", items: ["Goat meat (ihene)", "Whole chicken", "Geisha and Goya sardines"] },
    { name: "Drinks and tea", items: ["Inyange and Agashya juice", "Passion fruit, mango and guava juice", "Jamaican ginger beer", "Fanta, Coca-Cola and Sprite", "Kericho Gold and Ketepa tea", "Honey ginger tea"] },
    { name: "Dairy and pantry", items: ["Nido milk powder", "Blue Band", "Yogurt and buttermilk", "Honey", "Tomato paste", "Mayonnaise", "Parle-G and Maria biscuits"] },
    { name: "Hair, body and home", items: ["Movit hair care", "Glycerine and petroleum jelly", "African black soap", "Dettol and Zote soap", "Dish soap"] },
  ],
  // Formspree endpoint. Submissions carry _subject "Safari Supermarket website"
  // so they're distinguishable in the inbox. Swap this ID once a dedicated
  // Safari form (notifying uantoinette@gmail.com) exists.
  formspreeEndpoint: "https://formspree.io/f/xpqovwre",
} as const;

export const addressLine = `${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}`;
