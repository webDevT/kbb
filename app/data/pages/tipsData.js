// Tips page data
export const tipsData = {
  title: "Tips to Value Your Trade-In",
  subtitle:
    "You want to get the best value for your Trade-In and in turn, whoever buys your car is looking for the best value as well. Here are some tips to help.",
  showVideo: true,
  videoText: "Play Video",
  videoId: "149197692",
  videoPlatform: "vimeo",
  content: {
    pricesSection: {
      carImage: {
        src: "/prius-20.jpg",
        alt: "Prius car image",
        width: 300,
        height: 200,
      },
      logo: {
        src: "/logos/kbb-brandmark-logo-min.svg",
        alt: "Kelley Blue Book logo",
        width: 100,
        height: 50,
      },
      title: "How We Approach Valuations",
      description: [
        "The Kelley Blue Book® approach to all valuations, whether for new or used cars, is a neutral one in which vehicles are valued on a number of factors.",
        "These include condition, mileage, color, options and other objective criteria comparable with other similar vehicles in your local area. Here is how we determine the condition of your Trade-In.",
      ],
    },
    statistics: [
      {
        title: "Excellent",
        percentage: "3%",
        description: "Percentage of all vehicles we value",
        details: "Looks new and is in excellent mechanical condition",
        color: "blue",
        icon: "check-circle",
        criteria: [
          "Looks new and is in excellent mechanical condition",
          "Has never had any paint touch-ups and/or body work",
          "Does not need reconditioning",
          "The entire engine compartment is clean and free of leaks",
          "Is free of rust",
          "The body and interior are free of wear or visible defects",
          "Wheels are flawless",
          "All tires match and are like new",
          "Has a clean title history and will pass a safety and smog inspection",
          "Has a complete and verifiable service record",
        ],
      },
      {
        title: "Very Good",
        percentage: "23%",
        description: "Percentage of all vehicles we value",
        details:
          "Has minor cosmetic defects and is in excellent mechanical condition.",
        color: "green",
        icon: "check-circle",
        criteria: [
          "Has had minor paint touch-up and/or bodywork",
          "Requires minimal reconditioning",
          "The engine compartment is clean and free of leaks",
          "Is free of rust",
          "The body and interior have minimal signs of wear or visible defects",
          "Wheels are flawless",
          "All tires match and 75% or more tread remaining-",
          "Has a clean title history and will pass a safety and smog inspection",
          "Most service records are available",
        ],
      },
      {
        title: "Good",
        percentage: "56%",
        description: "Percentage of all vehicles we value",
        details:
          "Has some repairable cosmetic defects and is free of major mechanical problems.",
        color: "orange",
        icon: "check-circle",
        criteria: [
          "May need some servicing",
          "The paint and bodywork may require minor touch-ups",
          "The engine compartment may have minor leaks",
          "Has only minor rust, if any",
          "The body may have minor scratches or dings",
          "The interior has minor blemishes characteristic of normal wear",
          "Wheels may have minor repairable scratches and scrapes",
          "All tires match and have at least 50% of tread remaining",
          "Though it may need some reconditioning, it has a clean title history and will pass a safety and smog inspection",
          "Some service records are available",
        ],
      },
      {
        title: "Fair",
        percentage: "18%",
        description: "Percentage of all vehicles we value",
        details:
          "Has some cosmetic defect that require repairing and/or replacing.",
        color: "red",
        icon: "check-circle",
        criteria: [
          "Requires some mechanical repairs",
          "The paint and bodywork may require refinishing and body repair",
          "The engine compartment has leaks and may require repairs",
          "May have some repairable rust damage",
          "The body has dents, chips and/or scratches",
          "The interior has substantial wear, and may have small tears",
          "Wheels may have warped or bent, have major scratches, scrapes, or pitting and require replacement",
          "The tires may not match and need replacing",
          "Needs servicing, but is still in reasonable running condition with a clean title history",
          "A few service records are available",
        ],
      },
    ],
    tipsItems: [
      {
        title: "Clean Your Vehicle",
        description:
          "A clean vehicle gives a better first impression and can help you get a higher value.",
        icon: "car-wash",
      },
      {
        title: "Fix Minor Issues",
        description:
          "Address small problems like burnt-out bulbs or minor scratches before getting your vehicle valued.",
        icon: "wrench",
      },
      {
        title: "Gather Documentation",
        description:
          "Have your maintenance records and vehicle history ready to show the vehicle's care.",
        icon: "document",
      },
    ],
  },
};
