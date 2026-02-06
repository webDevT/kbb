// Valuation page data
export const valuationData = {
  title: "What Factors Into Valuation?",
  subtitle:
    "The Kelley Blue Book® team looks at valuations for the entire lifecycle of any vehicle in a way that is unique in the automotive industry. Understanding vehicle valuations fosters a more productive conversation about pricing and we believe that transparency about our approach helps build trust.",
  showVideo: true,
  videoText: "Play Video",
  videoId: "149087861",
  videoPlatform: "vimeo",

  // Content data
  content: {
    heroImage: {
      src: "/car1.jpg",
      alt: "Car image",
      width: 750,
      height: 300,
      styles: ["valuationImages", "car1"],
    },
    valuationDescription: {
      text: "Valuation is a term that refers to the guidance associated with the vehicle in a particular category. For example, a Typical Certified Pre-Owned (CPO) Asking Price represents the dealer's asking prices for a used vehicle covered by the automaker's CPO program.",
      styles: ["subtitle3", "center", "blue", "valuationsText"],
    },
    categoriesTitle: {
      text: "The categories for each vehicle value type",
      styles: ["mediumLargeLabel", "center"],
    },
    principlesText: {
      text: "The guiding principles for vehicle valuations of Kelley Blue are to remain neutral to the transaction by providing timely and local values. These values help remove friction from the sales process by easing the online to dealership experience.",
      styles: ["center", "valuationsHeaderText"],
    },
    definitionsTitle: {
      text: "Valuations Definitions",
      styles: ["center", "bold"],
    },
    dataPointsTitle: {
      text: "Below are examples of some of the data points reflected by the marketplace that impact the Kelley Blue Book® Price Advisor",
      styles: ["h4", "blue", "center", "valuationH4"],
    },
    bottomImage: {
      src: "/aqua-on-circle-floor-12.jpg",
      alt: "Aqua car on circle floor",
      width: 600,
      height: 400,
      styles: ["pricesImgCar"],
    },
  },

  // Feature cards data
  featureCards: [
    {
      title: "Analytics Provide Relevant Value",
      description:
        "Kelley Blue Book data scientists use quantitative and qualitative analytics to give you the most relevant value for a vehicle. They also use predictive analytics and industry and field analysts to review trends and forecasts so you get up-to-date information.",
      iconSrc: "/analytics-icon.svg",
    },
    {
      title: "The Principles Behind Valuations",
      description:
        "The Kelley Blue Book® Price Advisor uses data from many of these sources on a weekly basis. That's how you get the market reflective price range for any fully configured vehicle.",
      iconSrc: "/data-sources-icon.svg",
    },
    {
      title: "Kelley Blue Book® Fair Market Range",
      description:
        "The foundation for the Kelley Blue Book® Fair Market Range is based on actual weekly transactions in your local area captured as part of a comprehensive view of the market. Having weekly market reflective data for any vehicle gives you confidence that you are getting a fair price.",
      iconSrc: "/field-analysts-icon.svg",
    },
  ],

  // Vehicle items data
  vehicleItems: [
    {
      image: "/car-A-side-01.jpg",
      alt: "Side view of a white 4-door Honda Accord",
      title: "KELLEY BLUE BOOK® TRADE-IN RANGE",
      description:
        "Kelley Blue Book's estimate of what a consumer can reasonably expect to receive this week based on the style, condition, mileage and options of the vehicle when they trade it in to a dealer. However, every dealer is different and values are not guaranteed.",
      width: 300,
      height: 200,
    },
    {
      image: "/car-A-side-01.jpg",
      alt: "Side view of a white 4-door Honda Accord",
      title: "KELLEY BLUE BOOK® FAIR MARKET RANGE (USED CAR)",
      description:
        "Kelley Blue Book's estimate of what a consumer can reasonably expect to pay this week in their area for this year, make and model used vehicle with typical miles and configured with their selected options, excluding taxes, title and fees, when buying from a dealer. Each dealer sets and controls its own pricing.",
      width: 300,
      height: 200,
    },
    {
      image: "/car-A-side-01.jpg",
      alt: "Side view of a white 4-door Honda Accord",
      title: "KELLEY BLUE BOOK® FAIR MARKET RANGE (NEW CAR)",
      description:
        "A game-changing innovation, Kelley Blue Book launches KBB.com. New-car prices introduced first, then used car values in 1996. 20,000 visitors a month used KBB.com. KBB.com becomes the most visited automotive website in 1997.",
      width: 300,
      height: 200,
    },
    {
      image: "/car-A-side-01.jpg",
      alt: "Side view of a white 4-door Honda Accord",
      title: "MANUFACTURER SUGGESTED RETAIL PRICE (MSRP)",
      description:
        "Kelley Blue Book launches the Kelley Blue Book Mobile App helping customers determine their current vehicle's worth, check prices for their next one, or find a local dealer.",
      width: 300,
      height: 200,
    },
  ],

  // Data points
  dataPoints: [
    {
      title: "Local Geographic Data",
      description: ["Actual vehicle transactions from the 101 regions"],
      iconSrc: "/local-geographic-icon.svg",
    },
    {
      title: "New and Used Vehicle Transaction Data",
      description: [
        "Data from actual sales transactions",
        "Market trends and pricing patterns",
        "Regional variations in vehicle values",
      ],
      iconSrc: "/transaction-data-icon.svg",
    },
    {
      title: "Mileage, Color, Age, Condition and Demand",
      description: [
        "The actual mileage of a particular vehicle may affect its value",
        "Color may influence price due to demand",
        "Age of vehicle will influence its value",
        "Condition affects the vehicle value; the better the condition, the higher the value",
        "Demand of a certain make and model will influence the vehicle's value",
      ],
      iconSrc: "/vehicle-attributes-icon.svg",
    },
    {
      title: "Economic Variables",
      description: [
        "Variables like fuel cost, regional economic factors and season all affect the value of a vehicle",
      ],
      iconSrc: "/economic-variables-icon.svg",
    },
  ],
};
