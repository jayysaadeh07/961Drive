const DATA = [
  {
    "code": 1,
    "cat": "Law",
    "ar": {
      "q": "عند دخولك في نفق أثناء القيادة نهاراً، عليك:",
      "opts": [
        {
          "t": "تشغيل الإضاءة المنخفضة (أضواء التلاقي) وتخفيف السرعة",
          "ok": true
        },
        {
          "t": "استعمال الزمور",
          "ok": false
        },
        {
          "t": "تشغيل الإضاءة المنخفضة (أضواء التلاقي) وزيادة السرعة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "When entering a tunnel during daytime, the driver should:",
      "opts": [
        {
          "t": "Turn on the regular headlights (low beam) and slow down",
          "ok": true
        },
        {
          "t": "Sound the horn",
          "ok": false
        },
        {
          "t": "Turn on the regular headlights (low beam) and speed up",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "En conduisant dans un tunnel pendant le jour, le conducteur doit:",
      "opts": [
        {
          "t": "Allumer les feux de croisement et ralentir",
          "ok": true
        },
        {
          "t": "Klaxonner",
          "ok": false
        },
        {
          "t": "Allumer les feux de croisement et accélérer",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 2,
    "cat": "Law",
    "ar": {
      "q": "عند قيادتك لمركبة أثناء الليل خلف مركبة أخرى عليك:",
      "opts": [
        {
          "t": "تشغيل الإضاءة المنخفضة (أضواء التلاقي)",
          "ok": true
        },
        {
          "t": "استعمال أضواء الطريق (الإضاءة العالية)",
          "ok": false
        },
        {
          "t": "عدم استعمال الضوء",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "At night, when driving behind another vehicle, you should:",
      "opts": [
        {
          "t": "Turn on the normal headlights (low beam)",
          "ok": true
        },
        {
          "t": "Turn on the high beam",
          "ok": false
        },
        {
          "t": "Not use car headlights",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "La nuit, si vous circulez derrière un autre véhicule, vous devez:",
      "opts": [
        {
          "t": "Utiliser les feux de croisement",
          "ok": true
        },
        {
          "t": "Utiliser les feux de route",
          "ok": false
        },
        {
          "t": "Ne pas allumer les feux",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 3,
    "cat": "Law",
    "ar": {
      "q": "في حال ظهور مركبة من الجهة المعاكسة أثناء استعمالك للإضاءة العالية ليلاً عليك:",
      "opts": [
        {
          "t": "إطفاء الضوء نهائياً",
          "ok": false
        },
        {
          "t": "تقطيع الضوء بتبديله بين ضوء الطريق وضوء التلاقي",
          "ok": false
        },
        {
          "t": "الانتقال إلى ضوء التلاقي",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "If a car approaches from the other direction while your high beam is on, you should:",
      "opts": [
        {
          "t": "Turn off lights",
          "ok": false
        },
        {
          "t": "Switch between high and low beam repetitively",
          "ok": false
        },
        {
          "t": "Switch to normal headlights (low beam) immediately",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Si vous croisez un véhicule venant dans l’autre sens alors que vos feux de route sont allumés, vous devez:",
      "opts": [
        {
          "t": "Éteindre tous les feux",
          "ok": false
        },
        {
          "t": "Basculer répétitivement entre feux de route et feux de croisement",
          "ok": false
        },
        {
          "t": "Utiliser les feux de croisement immédiatement",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 4,
    "cat": "Law",
    "ar": {
      "q": "عند تعبئة خزان مركبتك بالوقود، عليك:",
      "opts": [
        {
          "t": "ألا تهتم لأن هذا الأمر لا ينطوي على أي خطر،",
          "ok": false
        },
        {
          "t": "أن تطفئ محرك المركبة",
          "ok": true
        },
        {
          "t": "أن تبقي المحرك شغالاً",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "When filling up your car with gas, you should:",
      "opts": [
        {
          "t": "Not care as it does not pose any threat",
          "ok": false
        },
        {
          "t": "Turn off the engine",
          "ok": true
        },
        {
          "t": "Keep the engine running",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Lorsque vous faites le plein de votre véhicule,",
      "opts": [
        {
          "t": "Vous pouvez fumer une cigarette",
          "ok": false
        },
        {
          "t": "Il faut arrêter le moteur",
          "ok": true
        },
        {
          "t": "Il n’est pas obligatoire d’arrêter le moteur",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 5,
    "cat": "Safety",
    "ar": {
      "q": "عندما تتحول الإشارة من اللون الأخضر إلى اللون الأصفر لحظة عبور مركبتك للتقاطع، عليك:",
      "opts": [
        {
          "t": "التوقف فوراً وسط التقاطع",
          "ok": false
        },
        {
          "t": "متابعة سيرك بانتباه",
          "ok": true
        },
        {
          "t": "تركيز نظرك على الإشارة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "If the traffic light turns yellow when your vehicle has already entered the intersection, you should:",
      "opts": [
        {
          "t": "Stop immediately in the middle of the intersection",
          "ok": false
        },
        {
          "t": "Continue forward cautiously",
          "ok": true
        },
        {
          "t": "Stare at the traffic light",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Si le feu jaune s’allume au moment de vous engager dans une intersection, vous devez:",
      "opts": [
        {
          "t": "Vous arrêter immédiatement",
          "ok": false
        },
        {
          "t": "Continuer de rouler avec prudence",
          "ok": true
        },
        {
          "t": "Garder les yeux sur les feux",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 6,
    "cat": "Law",
    "ar": {
      "q": "عند شعورك بالنعاس الشديد أثناء القيادة، عليك:",
      "opts": [
        {
          "t": "أن تتناول الأدوية المنشطة ومتابعة السير",
          "ok": false
        },
        {
          "t": "ألا تهتم للأمر لأن النعاس سيزول سريعاً",
          "ok": false
        },
        {
          "t": "أن توقف فوراً في مكان آمن لتأخذ قسطاً من الراحة",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "If you feel sleepy while driving, you should:",
      "opts": [
        {
          "t": "Take amphetamines and continue driving",
          "ok": false
        },
        {
          "t": "Not be concerned as it will pass",
          "ok": false
        },
        {
          "t": "Stop immediately at the side of the road to get some rest",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Si vous vous sentez fatigué et sur le point de vous endormir en conduisant, vous devez:",
      "opts": [
        {
          "t": "Prendre des amphétamines et poursuivre votre route",
          "ok": false
        },
        {
          "t": "Ne pas vous préoccuper, ça ira",
          "ok": false
        },
        {
          "t": "Vous arrêter à un endroit convenable au bord de la route et vous reposer",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 7,
    "cat": "Safety",
    "ar": {
      "q": "عند اقترابك من تقاطع معين يوجد فيه شرطي يقوم بتنظيم السير، ويوجد إشارة مرور ضوئية وإشارة سير ثابتة عليك الالتزام",
      "opts": [
        {
          "t": "بتعليمات شرطي السير",
          "ok": true
        },
        {
          "t": "بالإشارة الضوئية فقط",
          "ok": false
        },
        {
          "t": "بإشارة السير الثابتة فقط",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "When approaching an intersection that has a traffic policeman regulating traffic and an active traffic light and fixed traffic sign, you should:",
      "opts": [
        {
          "t": "Follow the traffic policeman’s instructions",
          "ok": true
        },
        {
          "t": "Follow the traffic lights",
          "ok": false
        },
        {
          "t": "Heed the fixed traffic sign",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Sur une intersection, en présence simultanée d’un agent de circulation, des feux tricolores et d’un signe fixe de route, vous devez:",
      "opts": [
        {
          "t": "Suivre les instructions de l’agent de circulation",
          "ok": true
        },
        {
          "t": "Respecter les feux de circulation",
          "ok": false
        },
        {
          "t": "Respecter le signe fixe de route",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 8,
    "cat": "Law",
    "ar": {
      "q": "فور جلوس السائق خلف المقود عليه أولاً أن:",
      "opts": [
        {
          "t": "يعدل المقعد، ثم يعدل المرايا، ثم يربط حزام الأمان، بهذا الترتيب",
          "ok": true
        },
        {
          "t": "يربط حزام الأمان، ثم يعدل المرايا، ثم يعدل المقعد، بهذا الترتيب",
          "ok": false
        },
        {
          "t": "يربط حزام الأمان، ثم يعدل المقعد، ثم يعدل المرايا، بهذا الترتيب",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "The moment you enter your vehicle, you should first perform the following necessary adjustments in order:",
      "opts": [
        {
          "t": "Adjust the seat, adjust the mirrors, and fasten the seat belt",
          "ok": true
        },
        {
          "t": "Fasten the seat belt, adjust the mirrors, and adjust your seat",
          "ok": false
        },
        {
          "t": "Fasten the seat belt, adjust the seat, and adjust the mirrors",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Lorsque vous vous installez dans votre véhicule vous devez d’abord:",
      "opts": [
        {
          "t": "Ajuster le siège, les miroirs, puis porter la ceinture de sécurité",
          "ok": true
        },
        {
          "t": "Porter la ceinture de sécurité, ajuster les miroirs, et puis le siège",
          "ok": false
        },
        {
          "t": "Porter la ceinture de sécurité, ajuster le siège, et puis les miroirs",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 9,
    "cat": "Law",
    "ar": {
      "q": "في كل يوم وقبل الانطلاق بالمركبة أو الدراجة لأول مرة، على السائق أن:",
      "opts": [
        {
          "t": "يستمع إلى نشرة الأحوال الجوية",
          "ok": false
        },
        {
          "t": "يقوم بفحص روتيني لمختلف أنظمة المركبة",
          "ok": true
        },
        {
          "t": "لا يقوم بأي فحص طالما أن المحرك يعمل",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Everyday prior to driving the vehicle, the driver should:",
      "opts": [
        {
          "t": "Listen to the weather forecast",
          "ok": false
        },
        {
          "t": "Do a routine check of the various vehicle systems",
          "ok": true
        },
        {
          "t": "Should not perform any routine checks as long as the engine is running",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Chaque jour, avant de démarrer le véhicule pour la première fois, le conducteur",
      "opts": [
        {
          "t": "Doit écouter la météo",
          "ok": false
        },
        {
          "t": "Doit effectuer une inspection routinière des systèmes du véhicule",
          "ok": true
        },
        {
          "t": "Ne doit pas effectuer une inspection routinière des systèmes du véhicule si le moteur fonctionne bien",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 10,
    "cat": "Law",
    "ar": {
      "q": "لا بأس على السائق أثناء القيادة إذا:",
      "opts": [
        {
          "t": "قرأ الصحيفة",
          "ok": false
        },
        {
          "t": "استعمل الهاتف",
          "ok": false
        },
        {
          "t": "استمع إلى الراديو بصوت منخفض",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "It is okay while driving for the driver to:",
      "opts": [
        {
          "t": "Read the newspaper",
          "ok": false
        },
        {
          "t": "Use the phone",
          "ok": false
        },
        {
          "t": "Listen to the radio at a low volume",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "En circulant, il est acceptable que le conducteur:",
      "opts": [
        {
          "t": "Lire le journal",
          "ok": false
        },
        {
          "t": "Utilise le téléphone",
          "ok": false
        },
        {
          "t": "Écoute la radio à bas volume",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 11,
    "cat": "Law",
    "ar": {
      "q": "على السائق والركاب أن يربطوا حزام الأمان",
      "opts": [
        {
          "t": "ضمن دقيقة من الانطلاق",
          "ok": false
        },
        {
          "t": "قبل الانطلاق",
          "ok": false
        },
        {
          "t": "قبل تشغيل المحرك",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "The driver and passengers should fasten their seat belt:",
      "opts": [
        {
          "t": "After a minute from setting off",
          "ok": false
        },
        {
          "t": "Prior to setting off",
          "ok": false
        },
        {
          "t": "Before turning on the car engine",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Le conducteur doit porter la ceinture de sécurité:",
      "opts": [
        {
          "t": "Il n’y a pas besoin de porter la ceinture de sécurité quand le véhicule est muni de coussins gonflables",
          "ok": false
        },
        {
          "t": "Au moment où un accident a lieu",
          "ok": false
        },
        {
          "t": "Avant de démarrer",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 12,
    "cat": "Law",
    "ar": {
      "q": "الهدف من مسند الرأس الموجود أعلى المقعد هو",
      "opts": [
        {
          "t": "منع انكسار الرقبة أو العنق إذا تعرضت المركبة لصدمة من الخلف",
          "ok": true
        },
        {
          "t": "استعماله كوسادة للنوم ليلاً في الرحلات الطويلة",
          "ok": false
        },
        {
          "t": "إراحة الرأس أثناء الرحلة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "The purpose of the head rest is",
      "opts": [
        {
          "t": "To protect the neck in a rear end collision",
          "ok": true
        },
        {
          "t": "To be used as a pillow for sleeping during long trips",
          "ok": false
        },
        {
          "t": "To rest the head during the car trip",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Le but de l’appui-tête est de:",
      "opts": [
        {
          "t": "Protéger le cou en cas d’une collision à l’arrière du véhicule",
          "ok": true
        },
        {
          "t": "Servir de coussin durant les longs voyages",
          "ok": false
        },
        {
          "t": "Poser la tête pour se relaxer",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 13,
    "cat": "Law",
    "ar": {
      "q": "تقل مقدرة السائق على التركيز أثناء القيادة بسبب:",
      "opts": [
        {
          "t": "تمتعه بالحيوية والنشاط",
          "ok": false
        },
        {
          "t": "الإرهاق والنعاس",
          "ok": true
        },
        {
          "t": "القيادة داخل المدينة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "The driver’s ability to focus is impaired during driving due to:",
      "opts": [
        {
          "t": "Having an abundance in energy",
          "ok": false
        },
        {
          "t": "Being sleepy and tired",
          "ok": true
        },
        {
          "t": "Driving inside the city",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "La capacité de concentration diminue chez le conducteur:",
      "opts": [
        {
          "t": "Quand il est plein d’énergie",
          "ok": false
        },
        {
          "t": "Quand il a sommeil",
          "ok": true
        },
        {
          "t": "Quand il roule dans la ville",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 14,
    "cat": "Law",
    "ar": {
      "q": "استخدام الهاتف الخلوي أثناء القيادة يؤثر على قيادة السائق بشكل:",
      "opts": [
        {
          "t": "إيجابي",
          "ok": false
        },
        {
          "t": "سلبي",
          "ok": true
        },
        {
          "t": "سلبي وإيجابي معاً",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Using a cell phone while driving impacts the driver’s ability to drive in a:",
      "opts": [
        {
          "t": "Positive way",
          "ok": false
        },
        {
          "t": "Negative way",
          "ok": true
        },
        {
          "t": "Both positive and negative way",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Utiliser le téléphone portable en conduisant a des effets:",
      "opts": [
        {
          "t": "Positifs",
          "ok": false
        },
        {
          "t": "Négatifs",
          "ok": true
        },
        {
          "t": "Positifs et négatifs en même temps",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 15,
    "cat": "Law",
    "ar": {
      "q": "النصيحة الأولى للسائق المحتسي للكحول هي:",
      "opts": [
        {
          "t": "أن يقود على سرعة منخفضة",
          "ok": false
        },
        {
          "t": "ألا يقود حتى ينتهي مفعول الكحول",
          "ok": true
        },
        {
          "t": "ألا يبالي للأمر",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "The first advice for a driver that consumed some alcohol is to:",
      "opts": [
        {
          "t": "Drive at low speeds",
          "ok": false
        },
        {
          "t": "Refrain from driving until the side effects of alcohol have disappeared",
          "ok": true
        },
        {
          "t": "Not to be bothered",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Le premier conseil à donner à un conducteur qui boit:",
      "opts": [
        {
          "t": "conduis lentement",
          "ok": false
        },
        {
          "t": "Ne conduis pas avant que l’effet de l’alcool n’ait disparu complètement",
          "ok": true
        },
        {
          "t": "Ne t’en préoccupes pas, ça ira",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 16,
    "cat": "Law",
    "ar": {
      "q": "إن القيادة تحت تأثير الأدوية المنومة تكون:",
      "opts": [
        {
          "t": "خطيرة",
          "ok": true
        },
        {
          "t": "أقل تعبا",
          "ok": false
        },
        {
          "t": "غير خطيرة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Driving under the influence of sleeping medication is:",
      "opts": [
        {
          "t": "Dangerous",
          "ok": true
        },
        {
          "t": "Delightful",
          "ok": false
        },
        {
          "t": "Not dangerous",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Conduire sous l’influence des médicaments est:",
      "opts": [
        {
          "t": "Dangereux",
          "ok": true
        },
        {
          "t": "Moins pénible",
          "ok": false
        },
        {
          "t": "Sans danger",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 17,
    "cat": "Law",
    "ar": {
      "q": "إذا علقت دواسة الوقود أثناء القيادة، عليك فورا أن:",
      "opts": [
        {
          "t": "تطفئ المحرك دون قفل المقود",
          "ok": true
        },
        {
          "t": "تشد فرامل اليد",
          "ok": false
        },
        {
          "t": "تصغر ترس السرعة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "If the gas pedal gets stuck while driving, the driver should immediately:",
      "opts": [
        {
          "t": "Turn off the engine without locking the steering wheel",
          "ok": true
        },
        {
          "t": "Pull the handbrake up",
          "ok": false
        },
        {
          "t": "Change to a lower gear",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Quand la pédale de l’accélérateur est bloquée, tu dois:",
      "opts": [
        {
          "t": "Arrêter le moteur sans verrouiller le volant",
          "ok": true
        },
        {
          "t": "Tirer le frein à main",
          "ok": false
        },
        {
          "t": "Changer le levier vers une vitesse plus petite",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 18,
    "cat": "Law",
    "ar": {
      "q": "إذا انفتح غطاء المحرك فجأة أثناء سير المركبة، عليك فوراً أن:",
      "opts": [
        {
          "t": "تزيد سرعتك قليلاً",
          "ok": false
        },
        {
          "t": "تخفف السرعة تدريجياً لتوقف المركبة إلى جانب الطريق",
          "ok": true
        },
        {
          "t": "تضغط على الفرامل بشدة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "If the car hood accidentally releases while driving down the road, you should immediately:",
      "opts": [
        {
          "t": "Increase your speed a little",
          "ok": false
        },
        {
          "t": "Reduce your speed gradually and pull to the side of the road",
          "ok": true
        },
        {
          "t": "Press firmly on the brakes",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Si le capot du moteur s’ouvre de lui-même lorsque que vous roulez sur la route, vous devez immédiatement:",
      "opts": [
        {
          "t": "Accélérer un petit peu",
          "ok": false
        },
        {
          "t": "Décélérer graduellement pour vous arrêter du côté de la route",
          "ok": true
        },
        {
          "t": "Appuyer fortement sur la pédale de frein",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 19,
    "cat": "Law",
    "ar": {
      "q": "في حال المطر الشديد، وحتى يتفادى السائق الماهر التأخير، يجب عليه أن يبدأ رحلته:",
      "opts": [
        {
          "t": "في وقت أبكر من المعتاد",
          "ok": true
        },
        {
          "t": "في وقت متأخر عن المعتاد",
          "ok": false
        },
        {
          "t": "متفائلا بالخير",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "To avoid being late during heavy rain, the driver should start his journey:",
      "opts": [
        {
          "t": "A bit earlier than usual",
          "ok": true
        },
        {
          "t": "A bit later than usual",
          "ok": false
        },
        {
          "t": "With good spirits",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Pour éviter d’être en retard quand il pleut, le conducteur doit:",
      "opts": [
        {
          "t": "Prendre la route un peu plus tôt que d’habitude",
          "ok": true
        },
        {
          "t": "Prendre la route un peu plus tard que d’habitude",
          "ok": false
        },
        {
          "t": "Prendre la route de bonne humeur",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 20,
    "cat": "Law",
    "ar": {
      "q": "قبل أن يصعد السائق إلى مركبته عليه أولاً أن:",
      "opts": [
        {
          "t": "يتأكد أن لديه وقت كاف",
          "ok": false
        },
        {
          "t": "ينظر تحت المركبة ويدور حولها",
          "ok": true
        },
        {
          "t": "يربط حزام الأمان",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Before stepping into the vehicle, the driver should:",
      "opts": [
        {
          "t": "Make sure he has enough time on his hands",
          "ok": false
        },
        {
          "t": "Look around and under the vehicle",
          "ok": true
        },
        {
          "t": "Fasten the seatbelt",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Avant de prendre le véhicule, le conducteur doit:",
      "opts": [
        {
          "t": "Vérifier qu’il a assez de temps",
          "ok": false
        },
        {
          "t": "Faire le tour du véhicule",
          "ok": true
        },
        {
          "t": "Porter la ceinture de sécurité",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 21,
    "cat": "Law",
    "ar": {
      "q": "يجب على سائق المركبة، أثناء القيادة على طرقات مزدحمة، أن يأخذ لمحة سريعة على المرايا مرة كل:",
      "opts": [
        {
          "t": "45 ثانية",
          "ok": false
        },
        {
          "t": "30 ثانية",
          "ok": false
        },
        {
          "t": "4 إلى 8 ثواني",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "While driving in heavy traffic, the driver should glance at his mirrors every:",
      "opts": [
        {
          "t": "4 to 8 seconds",
          "ok": true
        },
        {
          "t": "45 seconds",
          "ok": false
        },
        {
          "t": "30 seconds",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Lors d’un embouteillage, le conducteur doit vérifier ses rétroviseurs chaque:",
      "opts": [
        {
          "t": "4 à 8 secondes",
          "ok": true
        },
        {
          "t": "45 secondes",
          "ok": false
        },
        {
          "t": "30 secondes",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 22,
    "cat": "Law",
    "ar": {
      "q": "إذا أراد السائق أن ينعطف بمركبته إلى جهة اليمين، عليه قبل الانعطاف أن ينظر في:",
      "opts": [
        {
          "t": "المرآة اليسرى فقط",
          "ok": false
        },
        {
          "t": "المرآة اليمنى فقط",
          "ok": false
        },
        {
          "t": "كل المرايا وخاصة في المرآة اليمنى والبقعة العمياء",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "Before turning right, the driver should glance at:",
      "opts": [
        {
          "t": "All the mirrors, especially the right-side mirror and blind spots",
          "ok": true
        },
        {
          "t": "The right-side mirror only",
          "ok": false
        },
        {
          "t": "The left-side mirror only",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Avant de virer vers la droite, le conducteur doit jeter un coup d’œil sur:",
      "opts": [
        {
          "t": "Tous les miroirs, et surtout le rétroviseur extérieur droit et les angles morts",
          "ok": true
        },
        {
          "t": "Le rétroviseur extérieur droit uniquement",
          "ok": false
        },
        {
          "t": "Le rétroviseur extérieur gauche uniquement",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 23,
    "cat": "Law",
    "ar": {
      "q": "الخطر الأكبر الذي تشكله المركبات المتوقفة إلى جانب الرصيف الأيمن على السائق المار بقربها هو:",
      "opts": [
        {
          "t": "خروج المشاة وخاصة الأطفال من بين تلك المركبات المتوقفة",
          "ok": true
        },
        {
          "t": "رمي النفايات منها",
          "ok": false
        },
        {
          "t": "ارتفاع صوت الراديو منها",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "The biggest threat that vehicles parked on the right-side pavement pose to drivers passing close to them is:",
      "opts": [
        {
          "t": "Pedestrians, and children, appearing suddenly from between these parked vehicles",
          "ok": true
        },
        {
          "t": "Trash being thrown from them towards the passing vehicles",
          "ok": false
        },
        {
          "t": "Loud sounds from the radios of these vehicles",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Le plus grand danger que les véhicules garés sur la chaussée droite de la route posent sur les véhicules qui les croisent est caractérisé par:",
      "opts": [
        {
          "t": "Les piétons, et surtout les enfants, qui pourraient surgir d’entre ces véhicules à n’importe quel moment",
          "ok": true
        },
        {
          "t": "Les déchets qui pourraient être jetés de ces véhicules",
          "ok": false
        },
        {
          "t": "Le volume de leur radio",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 24,
    "cat": "Law",
    "ar": {
      "q": "الخطر الذي تشكله المركبات المتوقفة إلى جانب الرصيف الأيمن على السائق المار بقربها هو",
      "opts": [
        {
          "t": "احتمال انطلاق إحداها ودخولها السير فجأة",
          "ok": true
        },
        {
          "t": "إصدارها صوت جهاز إنذار السرقة",
          "ok": false
        },
        {
          "t": "فتح صندوق الأمتعة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "The threat that vehicles parked on the right-side pavement bring to drivers passing close to them is:",
      "opts": [
        {
          "t": "The alarm that would go off as the drivers cross next to these vehicles",
          "ok": false
        },
        {
          "t": "The opening of a car trunk",
          "ok": false
        },
        {
          "t": "The fact that any of these parked vehicles could take off and join traffic at any time",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Le danger que les véhicules garés sur la chaussée droite de la route posent sur les véhicules qui les croisent est caractérisé par:",
      "opts": [
        {
          "t": "Les sons émis par les systèmes antivol",
          "ok": false
        },
        {
          "t": "La porte du coffre qu’on peut ouvrir",
          "ok": false
        },
        {
          "t": "Le fait que ces véhicules pourraient à n’importe quel moment démarrer et joindre la circulation",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 25,
    "cat": "Law",
    "ar": {
      "q": "كسائق احترازي عليك أن:",
      "opts": [
        {
          "t": "أن لا تتنازل عن أفضليتك بالمرور",
          "ok": false
        },
        {
          "t": "تأخذ أفضليتك بالمرور عنوة لأنها من حقك",
          "ok": false
        },
        {
          "t": "تتنازل عن أفضليتك بالمرور منعا للحادث",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "As a cautious driver, you should:",
      "opts": [
        {
          "t": "Take the right of way by force as it is your right",
          "ok": false
        },
        {
          "t": "Yield the right of way to prevent road collisions",
          "ok": true
        },
        {
          "t": "Never yield your right of way",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "En tant que conducteur préventif, tu dois:",
      "opts": [
        {
          "t": "Insister sur la priorité de passage si elle te revient",
          "ok": false
        },
        {
          "t": "Céder la priorité de passage pour éviter un accident",
          "ok": true
        },
        {
          "t": "Ne jamais céder la priorité de passage",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 26,
    "cat": "Law",
    "ar": {
      "q": "أثناء القيادة، وقبل استعمالك للفرامل، عليك أولا أن تنظر:",
      "opts": [
        {
          "t": "في المرايا وخاصة في المرآة الداخلية",
          "ok": true
        },
        {
          "t": "إلى يمينك",
          "ok": false
        },
        {
          "t": "إلى يسارك",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "While driving and prior to hitting your brakes, you should first look:",
      "opts": [
        {
          "t": "In the mirrors, namely the rear-view mirror",
          "ok": true
        },
        {
          "t": "To your right",
          "ok": false
        },
        {
          "t": "To your left",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Avant de freiner, vous devez regarder:",
      "opts": [
        {
          "t": "Dans le rétroviseur intérieur",
          "ok": true
        },
        {
          "t": "à droite",
          "ok": false
        },
        {
          "t": "à gauche",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 27,
    "cat": "Law",
    "ar": {
      "q": "إن نظام منع انغلاق الفرامل (ABS) في المركبات الحديثة في حالة الفرملة الشديدة:",
      "opts": [
        {
          "t": "من الطبيعي أن يسبب ارتجاجاً في دواسة الفرامل فقط",
          "ok": false
        },
        {
          "t": "من الطبيعي أن يصدر ضوضاء وأن يسبب ارتجاجاً في دواسة الفرامل",
          "ok": true
        },
        {
          "t": "ليس من الطبيعي أن يصدر ضوضاء وأن يسبب ارتجاجاً في دواسة الفرامل",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "When strong braking is applied, ABS in modern vehicles:",
      "opts": [
        {
          "t": "Should not make noise or cause the brake pedal to pulsate",
          "ok": false
        },
        {
          "t": "Would normally make noise and cause the brake pedal to pulsate",
          "ok": true
        },
        {
          "t": "Would normally cause the brake pedal to pulsate",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "En cas de freinage bien appuyé, le système ABS des véhicules modernes:",
      "opts": [
        {
          "t": "Ne doit causer ni un bruit ni une vibration de la pédale de freins",
          "ok": false
        },
        {
          "t": "Peut causer un bruit et une vibration de la pédale de freins",
          "ok": true
        },
        {
          "t": "Peut causer une vibration de la pédale de freins uniquement",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 28,
    "cat": "Law",
    "ar": {
      "q": "من حسنات نظام منع انغلاق الفرامل (ABS) في المركبات الحديثة، في حالة الفرملة الشديدة، أنه:",
      "opts": [
        {
          "t": "يمنع انغلاق الفرامل فقط",
          "ok": false
        },
        {
          "t": "لا يمنع انغلاق الفرامل، ولا يمكن السائق من توجيه المركبة",
          "ok": false
        },
        {
          "t": "يمنع انغلاق الفرامل، ويمكن السائق من توجيه المركبة",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "One of the benefits of ABS in modern vehicles when strong braking is applied, is:",
      "opts": [
        {
          "t": "Preventing brakes from locking-up and allows the driver to maintain steering control of the vehicle",
          "ok": true
        },
        {
          "t": "Preventing brakes locking-up only",
          "ok": false
        },
        {
          "t": "Not preventing brakes locking-up and not helping the driver maintain steering control of the vehicle",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "En cas de freinage bien appuyé, le système ABS dans les véhicules modernes:",
      "opts": [
        {
          "t": "Empêche le blocage des freins, et permet au conducteur de maintenir le contrôle de son véhicule",
          "ok": true
        },
        {
          "t": "Empêche le blocage des freins uniquement",
          "ok": false
        },
        {
          "t": "N’empêche pas le blocage des freins et ne permet pas au conducteur de maintenir le contrôle de son véhicule",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 29,
    "cat": "Law",
    "ar": {
      "q": "عند تعرض مركبتك للإنزلاق، عليك، وبسرعة بديهة، أن:",
      "opts": [
        {
          "t": "تضغط الفرامل وتوجه مركبتك بعكس اتجاه مؤخرتها",
          "ok": false
        },
        {
          "t": "ترفع قدمك عن دواسة الوقود ولا تضغط على الفرامل، وأن توجه المركبة إلى الجهة التي تنزلق بها",
          "ok": true
        },
        {
          "t": "تزيد السرعة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "If your vehicle is beginning to lose traction on a slippery surface, you should spontaneously:",
      "opts": [
        {
          "t": "Increase your speed",
          "ok": false
        },
        {
          "t": "Press on the brakes and steer your vehicle in the opposite direction to your vehicle’s rear",
          "ok": false
        },
        {
          "t": "Get your foot off the accelerator (don’t press on the brakes) and steer your vehicle in the same direction",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "En cas de dérapage, vous devez:",
      "opts": [
        {
          "t": "Augmenter votre vitesse",
          "ok": false
        },
        {
          "t": "Freiner et diriger votre véhicule dans le sens opposé au dérapage",
          "ok": false
        },
        {
          "t": "Retirer le pied de la pédale d’accélération sans appuyer sur la pédale de frein, et diriger le véhicule dans le sens du dérapage",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 30,
    "cat": "Law",
    "ar": {
      "q": "إن تركك لمسافة أمان بين مركبتك والمركبة التي أمامك مباشرة أثناء السير يمكنك من:",
      "opts": [
        {
          "t": "تفادي اصطدامك بها في حال توقفت فجأة",
          "ok": true
        },
        {
          "t": "التمتع بالمناظر الخلابة حولك",
          "ok": false
        },
        {
          "t": "قراءة لوحة تسجيل تلك المركبة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "If you leave a safe distance between your vehicle and the vehicle in front, you will be able to:",
      "opts": [
        {
          "t": "Read the plate number of that vehicle",
          "ok": false
        },
        {
          "t": "Avoid a collision with that vehicle should it make a sudden stop",
          "ok": true
        },
        {
          "t": "Enjoy the view surrounding you",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Le conducteur doit laisser un espace de sécurité entre son véhicule et le véhicule devant lui pour:",
      "opts": [
        {
          "t": "Lire le numéro inscrit sur la plaque d’immatriculation arrière",
          "ok": false
        },
        {
          "t": "Eviter la collision avec ce véhicule au cas où il s’arrête soudainement",
          "ok": true
        },
        {
          "t": "Profiter des vues fabuleuses qui l’entourent",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 31,
    "cat": "Safety",
    "ar": {
      "q": "لحظة انطلاق المركبة التي أمامك مباشرة عند تحول ضوء إشارة المرور من اللون الأحمر إلى اللون الأخضر عليك أن:",
      "opts": [
        {
          "t": "تنطلق فوراً بمركبتك خلفها وبسرعة",
          "ok": false
        },
        {
          "t": "تزمر",
          "ok": false
        },
        {
          "t": "تتأكد من خلو الطريق ثم تنطلق بمركبتك",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "When the vehicle in front immediately takes off the moment a red light turns green, you should:",
      "opts": [
        {
          "t": "Take off immediately after it and fast",
          "ok": false
        },
        {
          "t": "Sound your horn",
          "ok": false
        },
        {
          "t": "Make sure the road is empty then take off",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Le véhicule devant vous se lance immédiatement lorsque le feu rouge tourne au vert, dans ce cas vous devez:",
      "opts": [
        {
          "t": "Vous lancer immédiatement derrière ce véhicule",
          "ok": false
        },
        {
          "t": "Klaxonner",
          "ok": false
        },
        {
          "t": "Attendre deux secondes avant de démarrer",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 32,
    "cat": "Safety",
    "ar": {
      "q": "عندما تقترب بمركبتك من إشارة مرور ضوئية تصدر ضوء واحد أصفر متقطع، يجب عليك أن:",
      "opts": [
        {
          "t": "تربط حزام الأمان",
          "ok": false
        },
        {
          "t": "تعطي الأفضلية",
          "ok": true
        },
        {
          "t": "تتوقف",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "When approaching an intersection with a flashing yellow traffic light, you should:",
      "opts": [
        {
          "t": "Stop",
          "ok": false
        },
        {
          "t": "Fasten the seatbelt",
          "ok": false
        },
        {
          "t": "Provide right of way",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Lorsque vous vous approchez d’une intersection où un feu orange clignote, vous devez:",
      "opts": [
        {
          "t": "Continuer à la même vitesse",
          "ok": false
        },
        {
          "t": "Porter la ceinture de sécurité",
          "ok": false
        },
        {
          "t": "Céder la priorité",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 33,
    "cat": "Safety",
    "ar": {
      "q": "إن وضع حزام الأمان:",
      "opts": [
        {
          "t": "غير ضروري بالمطلق",
          "ok": false
        },
        {
          "t": "ضروري للراكبين الأماميين فقط",
          "ok": false
        },
        {
          "t": "ضروري لجميع ركاب السيارة",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "The seat belt must be used:",
      "opts": [
        {
          "t": "By front-seat passengers only",
          "ok": false
        },
        {
          "t": "Not absolutely necessary",
          "ok": false
        },
        {
          "t": "By all passengers",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Le port de la ceinture de sécurité",
      "opts": [
        {
          "t": "Est obligatoire pour les passagers devant seulement",
          "ok": false
        },
        {
          "t": "N’est pas nécessaire",
          "ok": false
        },
        {
          "t": "Est obligatoire pour tous les passagers",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 34,
    "cat": "Law",
    "ar": {
      "q": "في حال حصول تعطل فجائي في السيارة وأنت تسير بها على الطريق العام، عليك أن:",
      "opts": [
        {
          "t": "تغادر الطريق العام عند أقرب مسافة",
          "ok": true
        },
        {
          "t": "توقف السيارة فوراً حيث أنت",
          "ok": false
        },
        {
          "t": "تتابع السير إلى المكان الذي تقصد",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "If your vehicle suddenly malfunctions while driving on a highway, you should",
      "opts": [
        {
          "t": "Leave the highway from the nearest exit",
          "ok": true
        },
        {
          "t": "Stop the car immediately in the place you’re at",
          "ok": false
        },
        {
          "t": "Keep on driving to your destination",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Si ton véhicule tombe en panne sur l’autoroute, tu dois:",
      "opts": [
        {
          "t": "Te dégager de l’autoroute au premier détour",
          "ok": true
        },
        {
          "t": "T’arrêter immédiatement là où tu es",
          "ok": false
        },
        {
          "t": "Continuer vers ta destination",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 35,
    "cat": "Law",
    "ar": {
      "q": "يحب على السائق أن يمسك بالمقود:",
      "opts": [
        {
          "t": "بيد واحدة",
          "ok": false
        },
        {
          "t": "بكلتا اليدين",
          "ok": true
        },
        {
          "t": "بأصابيع اليدين",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "The driver should hold the steering wheel:",
      "opts": [
        {
          "t": "With one hand",
          "ok": false
        },
        {
          "t": "With both hands",
          "ok": true
        },
        {
          "t": "With his fingertips",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Le conducteur doit tenir le volant avec:",
      "opts": [
        {
          "t": "Une seule main",
          "ok": false
        },
        {
          "t": "Les deux mains",
          "ok": true
        },
        {
          "t": "Le bout des doigts",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 36,
    "cat": "Safety",
    "ar": {
      "q": "لا يجوز أن يزيد عدد الركاب في الشاحنة المحملة عن:",
      "opts": [
        {
          "t": "شخص واحد",
          "ok": false
        },
        {
          "t": "العدد المحدد في الرخصة",
          "ok": true
        },
        {
          "t": "لا يحق لها نقل أي شخص",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Passengers of a loaded truck should not exceed:",
      "opts": [
        {
          "t": "One passenger",
          "ok": false
        },
        {
          "t": "The authorized number of passengers",
          "ok": true
        },
        {
          "t": "Are not entitled to transport passengers",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Il n’est pas permis à un camion chargé de prendre:",
      "opts": [
        {
          "t": "Plus qu’un passager",
          "ok": false
        },
        {
          "t": "Plus que le nombre permis de passagers",
          "ok": true
        },
        {
          "t": "Il n’est pas permis aux camions chargés de prendre des passagers",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 37,
    "cat": "Law",
    "ar": {
      "q": "عند ربط القاطرة بالمقطورة، على السائق أن يتأكد من أن:",
      "opts": [
        {
          "t": "مكابح المقطورة مشدودة وأرجلها تلامس الأرض",
          "ok": true
        },
        {
          "t": "مكابح المقطورة غير مشدودة وأرجلها تلامس الأرض",
          "ok": false
        },
        {
          "t": "المقطورة تلامس الأرض على رجل واحدة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Upon coupling the trailer with the tractor, the driver should make sure that the:",
      "opts": [
        {
          "t": "One leg is lowered to the ground",
          "ok": false
        },
        {
          "t": "Trailer brake is applied and its legs are lowered to the ground",
          "ok": true
        },
        {
          "t": "Trailer brake is released and its legs lowered are lowered to the ground",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "En attelant la remorque au véhicule le conducteur doit s’assurer que:",
      "opts": [
        {
          "t": "Une seule roue de la remorque touche le sol",
          "ok": false
        },
        {
          "t": "Les freins de la remorque sont tirés et ses roues touchent le sol",
          "ok": true
        },
        {
          "t": "Les freins de la remorque sont libres et ses roues touchent le sol",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 38,
    "cat": "Law",
    "ar": {
      "q": "بعد ربط القاطرة بالمقطورة على السائق أن ينتبه إلى أن",
      "opts": [
        {
          "t": "خطوط الهواء والأسلاك الكهربائية موصولة بشكل جيد",
          "ok": true
        },
        {
          "t": "خطوط الهواء فقط موصولة بشكل جيد",
          "ok": false
        },
        {
          "t": "الأسلاك الكهربائية فقط موصولة بشكل جيد",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "After coupling the trailer with the tractor, the driver should make sure that the:",
      "opts": [
        {
          "t": "Electric lines only are connected properly",
          "ok": false
        },
        {
          "t": "Air pipes and electric lines are connected properly",
          "ok": true
        },
        {
          "t": "Air pipes only are connected properly",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Après avoir attelé la remorque au tracteur, le conducteur doit vérifier que:",
      "opts": [
        {
          "t": "seuls les tuyaux d’air sont connectés convenablement",
          "ok": false
        },
        {
          "t": "les tuyaux d’air et les fils électriques sont connectés convenablement",
          "ok": true
        },
        {
          "t": "seuls les fils électriques sont connectés convenablement",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 39,
    "cat": "Law",
    "ar": {
      "q": "عند الشروع بربط القاطرة بالمقطورة على السائق أن:",
      "opts": [
        {
          "t": "يرجع القاطرة ببطء فوق المقطورة",
          "ok": false
        },
        {
          "t": "يرجع القاطرة بسرعة تحت المقطورة",
          "ok": false
        },
        {
          "t": "يرجع القاطرة ببطء تحت المقطورة",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "When coupling the trailer to the tractor, the driver should:",
      "opts": [
        {
          "t": "Reverse slowly above the trailer",
          "ok": false
        },
        {
          "t": "Reverse quickly below the trailer",
          "ok": false
        },
        {
          "t": "Reverse slowly below the trailer",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Pour atteler la remorque, le conducteur du tracteur doit:",
      "opts": [
        {
          "t": "Reculer le tracteur lentement au dessus de la remorque",
          "ok": false
        },
        {
          "t": "Reculer le tracteur lentement au dessous de la remorque",
          "ok": false
        },
        {
          "t": "Reculer le tracteur rapidement au dessous de la remorque",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 40,
    "cat": "Law",
    "ar": {
      "q": "عند فصل القاطرة عن المقطورة، على السائق أن يختار مكاناً:",
      "opts": [
        {
          "t": "منحدراً وليناً.",
          "ok": false
        },
        {
          "t": "مسطحاً ولينا.",
          "ok": true
        },
        {
          "t": "منحدراً وصلباً.",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "When uncoupling the trailer from the tractor, the driver must select a place:",
      "opts": [
        {
          "t": "With a plane area and soft ground",
          "ok": true
        },
        {
          "t": "With an incline and solid ground",
          "ok": false
        },
        {
          "t": "With an incline and soft ground",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Pour détacher la remorque du tracteur, le conducteur doit choisir:",
      "opts": [
        {
          "t": "Une surface plane et molle",
          "ok": true
        },
        {
          "t": "Une surface inclinée et dure",
          "ok": false
        },
        {
          "t": "Une surface inclinée et molle",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 41,
    "cat": "Law",
    "ar": {
      "q": "عند فصل القاطرة عن المقطورة على السائق أن:",
      "opts": [
        {
          "t": "يشد فرامل المقطورة ولا ينزل أرجلها إلى أقصى حد",
          "ok": false
        },
        {
          "t": "يشد فرامل المقطورة وينزل أرجلها إلى أقصى حد",
          "ok": true
        },
        {
          "t": "لا يشد فرامل المقطورة وينزل أرجلها إلى أقصى حد",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Upon uncoupling the trailer from the tractor, the driver should:",
      "opts": [
        {
          "t": "Apply the trailer brake and lower its legs to the maximum",
          "ok": true
        },
        {
          "t": "Release the trailer brake and lower its legs to the maximum",
          "ok": false
        },
        {
          "t": "Apply the trailer brake firmly and not lower its legs to the maximum",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Pour détacher la remorque du tracteur, le conducteur doit:",
      "opts": [
        {
          "t": "Tirer les freins de la remorque et abaisser ses roues au maximum",
          "ok": true
        },
        {
          "t": "Libérer les freins de la remorque et abaisser ses roues au maximum",
          "ok": false
        },
        {
          "t": "Tirer les freins de la remorque et abaisser ses roues à moitié",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 42,
    "cat": "Law",
    "ar": {
      "q": "لسائق المركبة الثقيلة بقع عمياء حول مركبته وعددها:",
      "opts": [
        {
          "t": "أربع بقع عمياء على الأقل",
          "ok": true
        },
        {
          "t": "ثماني بقع عمياء على الأقل",
          "ok": false
        },
        {
          "t": "ثلاث بقع عمياء",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "The heavy vehicle driver has numerous blind spots around his vehicle. The count of these blind spots is:",
      "opts": [
        {
          "t": "At least four",
          "ok": true
        },
        {
          "t": "At least eight",
          "ok": false
        },
        {
          "t": "Three",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Les angles morts du poids lourd sont:",
      "opts": [
        {
          "t": "Au minimum quatre",
          "ok": true
        },
        {
          "t": "Au minimum huit",
          "ok": false
        },
        {
          "t": "Trois",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 43,
    "cat": "Law",
    "ar": {
      "q": "على سائق المركبة الثقيلة أن ينتبه إلى ارتفاع مركبته خاصة:",
      "opts": [
        {
          "t": "عند مروره فوق جسر",
          "ok": false
        },
        {
          "t": "عند مروره تحت جسر أو دخوله في نفق",
          "ok": true
        },
        {
          "t": "عندما يقود على طرقات مفتوحة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "The heavy vehicle driver should pay attention to the height of his vehicle especially:",
      "opts": [
        {
          "t": "When driving on freeways",
          "ok": false
        },
        {
          "t": "When driving over a bridge",
          "ok": false
        },
        {
          "t": "When driving under a bridge or into a tunnel",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Le conducteur du poids lourd doit prendre en considération la hauteur de son véhicule en roulant notamment:",
      "opts": [
        {
          "t": "Sur l’autoroute",
          "ok": false
        },
        {
          "t": "Sur un pont",
          "ok": false
        },
        {
          "t": "Sous un pont ou dans un tunnel",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 44,
    "cat": "Law",
    "ar": {
      "q": "على كل سائق مركبة ثقيلة أن ينتبه إلى عرض مركبته خاصة:",
      "opts": [
        {
          "t": "عند قيادته في الطرق المفتوحة",
          "ok": false
        },
        {
          "t": "عند أخذه قسطاً من الراحة",
          "ok": false
        },
        {
          "t": "عند تجاوزه لمركبة أخرى",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "The heavy vehicle driver should give special care for the width of his vehicle especially:",
      "opts": [
        {
          "t": "When overtaking another vehicle",
          "ok": true
        },
        {
          "t": "When driving on the freeway",
          "ok": false
        },
        {
          "t": "When taking a rest",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Le conducteur du poids lourd doit prendre en considération la largeur de son véhicule notamment:",
      "opts": [
        {
          "t": "En dépassant un autre véhicule",
          "ok": true
        },
        {
          "t": "En circulant sur l’autoroute",
          "ok": false
        },
        {
          "t": "Pendant les siestes",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 45,
    "cat": "Law",
    "ar": {
      "q": "على سائق المركبة الثقيلة أن:",
      "opts": [
        {
          "t": "يرجع إلى الخلف في الأماكن المكتظة",
          "ok": false
        },
        {
          "t": "يرجع إلى الخلف بعد التقاطع مباشرة",
          "ok": false
        },
        {
          "t": "يتفادى الرجوع إلى الخلف في الأماكن المكتظة",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "The heavy vehicle driver should:",
      "opts": [
        {
          "t": "Reverse in crowded places",
          "ok": false
        },
        {
          "t": "Reverse immediately after an intersection",
          "ok": false
        },
        {
          "t": "Avoid reversing in crowded places",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Le conducteur du poids lourd:",
      "opts": [
        {
          "t": "Doit faire marche arrière dans les endroits bondés",
          "ok": false
        },
        {
          "t": "Doit faire marche arrière aux intersections",
          "ok": false
        },
        {
          "t": "Ne doit pas faire marche arrière dans les endroits bondés",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 46,
    "cat": "Law",
    "ar": {
      "q": "التعامل مع المركبات الثقيلة يختلف عنه مع المركبات الصغيرة، فعند انعطاف سائق المركبة الثقيلة إلى اليمين:",
      "opts": [
        {
          "t": "لا يجب ترك مسافة كافية لجهة اليمين",
          "ok": false
        },
        {
          "t": "يجب ترك مسافة كافية في الأمام",
          "ok": false
        },
        {
          "t": "يجب ترك مسافة كافية لجهة اليمين",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "Dealing with heavy vehicles differs from smaller vehicles, thus when turning to the right, the driver of a heavy vehicle should:",
      "opts": [
        {
          "t": "Not allow enough distance to his right side",
          "ok": false
        },
        {
          "t": "Allow enough distance in the front",
          "ok": false
        },
        {
          "t": "Allow enough distance to his right side",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "En virant à droite, le conducteur d’un poids lourd:",
      "opts": [
        {
          "t": "Ne doit pas laisser une distance suffisante à sa droite",
          "ok": false
        },
        {
          "t": "Doit laisser une distance suffisante devant lui",
          "ok": false
        },
        {
          "t": "Doit laisser une distance suffisante à sa droite",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 47,
    "cat": "Law",
    "ar": {
      "q": "حين تقود مركبتك الثقيلة في منعطف يسار، وكي تتفادى عبور عجلاتك اليسرى الخلفية لخط وسط الطريق، عليك أن:",
      "opts": [
        {
          "t": "تأخذ أقصى يسارك خلال المنعطف",
          "ok": false
        },
        {
          "t": "تأخذ يمينك قليلا خلال المنعطف",
          "ok": true
        },
        {
          "t": "تزيد سرعتك خلال المنعطف",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "In order to avoid your heavy vehicle’s rear left wheels from crossing the center line as you negotiate a left hand turn, you should:",
      "opts": [
        {
          "t": "Take the extreme left at the turn",
          "ok": false
        },
        {
          "t": "Take the right a bit at the turn",
          "ok": true
        },
        {
          "t": "Increase your speed at the turn",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Pour éviter que les roues à gauche à l’arrière du poids lourd ne dépassent la ligne centrale lors d’un virage à gauche, vous devez:",
      "opts": [
        {
          "t": "Prendre l’extrême gauche",
          "ok": false
        },
        {
          "t": "Prendre un peu votre droite",
          "ok": true
        },
        {
          "t": "Augmenter la vitesse",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 48,
    "cat": "Law",
    "ar": {
      "q": "حين تقود مركبتك الثقيلة في منعطف يمين، وكي تتفادى نزول عجلاتك اليمنى الخلفية عن حافة الطريق، عليك أن:",
      "opts": [
        {
          "t": "تقود مركبتك في وسط مسربك",
          "ok": true
        },
        {
          "t": "تأخذ أقصى يمينك خلال المنعطف",
          "ok": false
        },
        {
          "t": "تزيد سرعتك خلال المنعطف",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "In order to avoid your heavy vehicle’s rear right wheels from skidding off the road as you negotiate a right hand turn, you should:",
      "opts": [
        {
          "t": "Take to the right at the turn",
          "ok": false
        },
        {
          "t": "Increase your speed at the turn",
          "ok": false
        },
        {
          "t": "Drive in the middle of the lane",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Pour éviter que les roues à droite à l’arrière du poids lourd ne se branlent au bord de la route lors d’un virage à droite, vous devez:",
      "opts": [
        {
          "t": "Prendre l’extrême droite",
          "ok": false
        },
        {
          "t": "Augmenter la vitesse",
          "ok": false
        },
        {
          "t": "Rouler au milieu de la voie",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 49,
    "cat": "Law",
    "ar": {
      "q": "عند اقترابك من رأس مرتفع للطريق، عليك أن تتوقع خلف القمة:",
      "opts": [
        {
          "t": "طريق مستقيم",
          "ok": false
        },
        {
          "t": "وجود عقبات",
          "ok": true
        },
        {
          "t": "عدم وجود عقبات",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "As you approach a hill top, you should always expect _____ behind the peak",
      "opts": [
        {
          "t": "Obstacles",
          "ok": true
        },
        {
          "t": "No obstacles",
          "ok": false
        },
        {
          "t": "A straight stretch of road",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "En vous approchant du sommet d’une pente,",
      "opts": [
        {
          "t": "vous devez vous attendre à des obstacles",
          "ok": true
        },
        {
          "t": "vous ne devez pas vous attendre à des obstacles",
          "ok": false
        },
        {
          "t": "vous devez vous attendre à une longue route droite",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 50,
    "cat": "Law",
    "ar": {
      "q": "للسيطرة على مركبتك وأنت تقودها على المنحدرات، يجب عليك أن تعتمد بشكل أساسي على استعمال:",
      "opts": [
        {
          "t": "الفرامل",
          "ok": false
        },
        {
          "t": "فرامل اليد",
          "ok": false
        },
        {
          "t": "ترس منخفض",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "While driving your heavy vehicle downhill and in order to keep control of your vehicle, you should mainly depend on using:",
      "opts": [
        {
          "t": "An appropriate low gear",
          "ok": true
        },
        {
          "t": "The brakes",
          "ok": false
        },
        {
          "t": "The hand brake",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "En roulant dans une descente et pour contrôler votre poids lourd, vous devez notamment:",
      "opts": [
        {
          "t": "Changer le levier vers une vitesse plus petite",
          "ok": true
        },
        {
          "t": "Utiliser les freins",
          "ok": false
        },
        {
          "t": "Utiliser le frein à main",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 51,
    "cat": "Law",
    "ar": {
      "q": "استعمال المكابح الرئيسية في المركبة بشكل متواصل على منحدر طويل يبطل مفعول المكابح بسبب:",
      "opts": [
        {
          "t": "ازدياد حرارتها",
          "ok": true
        },
        {
          "t": "ضغط سائل الكبح",
          "ok": false
        },
        {
          "t": "قوة المنحدر",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Using the main brakes of your heavy vehicle continuously when driving downhill for long disables the brakes due of:",
      "opts": [
        {
          "t": "Slope steepness",
          "ok": false
        },
        {
          "t": "Heat build-up",
          "ok": true
        },
        {
          "t": "Break oil pressure",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Le freinage continu dans une longue descente diminue l’efficacité des freins à cause:",
      "opts": [
        {
          "t": "de la forte inclinaison de la pente",
          "ok": false
        },
        {
          "t": "de l’augmentation de leur température",
          "ok": true
        },
        {
          "t": "de la pression hydraulique du système de freinage",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 52,
    "cat": "Law",
    "ar": {
      "q": "إذا دخلت منحدرا طويلا بمركبتك الثقيلة وتأخرت بالانتقال إلى ترس سرعة منخفض وأصبحت سرعتك عالية فسوف:",
      "opts": [
        {
          "t": "يصبح من السهل عليك الانتقال إلى ترس سرعة منخفض",
          "ok": false
        },
        {
          "t": "يصبح من المستحيل الانتقال إلى ترس سرعة منخفض للسيطرة على المركبة",
          "ok": true
        },
        {
          "t": "يصبح بإمكانك تجاوز المركبات بالجملة وبشكل آمن",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "If the driver doesn’t change quickly to a low gear as he starts to drive downhill, and the heavy vehicle gains speed:",
      "opts": [
        {
          "t": "It will be easy to change to a lower gear",
          "ok": false
        },
        {
          "t": "It will be impossible to change to a lower gear to have more control over the vehicle",
          "ok": true
        },
        {
          "t": "The driver will be able to overtake other vehicles safely",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Lors d’une longue descente, si le conducteur ne diminue pas la vitesse d’embrayage au bon moment, la vitesse du poids lourd augmente et:",
      "opts": [
        {
          "t": "Il sera facile de passer à une vitesse d’embrayage plus petite",
          "ok": false
        },
        {
          "t": "Il sera impossible de passer à une vitesse d’embrayage plus petite pour contrôler le véhicule",
          "ok": true
        },
        {
          "t": "Il sera possible de dépasser plusieurs véhicules à la fois",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 53,
    "cat": "Law",
    "ar": {
      "q": "عند قيادتك لمركبتك الثقيلة صعوداً متواصلا يجب عليك:",
      "opts": [
        {
          "t": "تجنب إجهاد المحرك",
          "ok": true
        },
        {
          "t": "التزام الجهة اليسرى",
          "ok": false
        },
        {
          "t": "عدم السماح للمركبات الصغيرة بتجاوزك",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "As you drive your heavy vehicle uphill for a long period of time, you should:",
      "opts": [
        {
          "t": "Prevent smaller vehicles from overtaking you",
          "ok": false
        },
        {
          "t": "Stick to driving on the left",
          "ok": false
        },
        {
          "t": "Avoid engine pressure build-up",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Lorsque vous conduisez votre poids lourd le long d’une montée, vous devez:",
      "opts": [
        {
          "t": "Empêcher les autres véhicules de vous dépasser",
          "ok": false
        },
        {
          "t": "Circuler à gauche",
          "ok": false
        },
        {
          "t": "Eviter d’épuiser le moteur",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 54,
    "cat": "Law",
    "ar": {
      "q": "عند قيادتك لمركبتك الثقيلة صعوداً متواصلا عليك:",
      "opts": [
        {
          "t": "التزام أقصى اليمين قدر المستطاع",
          "ok": true
        },
        {
          "t": "التزام أقصى اليسار قدر المستطاع",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "As you drive your heavy vehicle uphill for a long period of time, you should:",
      "opts": [
        {
          "t": "Keep to the extreme left as much as possible",
          "ok": false
        },
        {
          "t": "Keep to the extreme right as much as possible",
          "ok": true
        },
        {
          "t": "Check the fuel gauge continuously",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Lorsque vous conduisez votre poids lourd pendant longtemps sur une montée, vous devez:",
      "opts": [
        {
          "t": "Rester à l’extrême gauche autant que possible",
          "ok": false
        },
        {
          "t": "Rester à l’extrême droite autant que possible",
          "ok": true
        },
        {
          "t": "Consulter la jauge du carburant",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 55,
    "cat": "Law",
    "ar": {
      "q": "إذا كنت تريد أن تتجاوز بمركبتك الثقيلة مركبة أخرى صعوداً وكان ذلك سيستغرق وقتا طويلا فعليك أن:",
      "opts": [
        {
          "t": "تصر على القيام بهذا التجاوز",
          "ok": false
        },
        {
          "t": "تزيد من سرعتك فوق الحد المسموح",
          "ok": false
        },
        {
          "t": "تصرف النظر عن هذا التجاوز",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "If you are going to overtake a vehicle uphill with your heavy vehicle and it will take too long, you should:",
      "opts": [
        {
          "t": "Insist on overtaking",
          "ok": false
        },
        {
          "t": "Go beyond the speed limit",
          "ok": false
        },
        {
          "t": "Forget about overtaking the vehicle",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Si en conduisant votre poids lourd vous avez besoin de trop de temps pour dépasser un véhicule sur une montée, vous devez:",
      "opts": [
        {
          "t": "Etre résolu",
          "ok": false
        },
        {
          "t": "Dépasser la limite de vitesse autorisée",
          "ok": false
        },
        {
          "t": "Annuler le dépassement ou le remettre à plus tard",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 56,
    "cat": "Law",
    "ar": {
      "q": "قيادة المركبة الثقيلة على طريق وعرة تحتم عليك أن:",
      "opts": [
        {
          "t": "تركز اهتمامك إلى الخلف",
          "ok": false
        },
        {
          "t": "تزيد من سرعتك قليلا",
          "ok": false
        },
        {
          "t": "تكون حذرا وأن تخطط للطريق مسبقا",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "When you are about to drive your heavy vehicle off-road, you should:",
      "opts": [
        {
          "t": "Increase your speed a little",
          "ok": false
        },
        {
          "t": "Plan your path carefully",
          "ok": true
        },
        {
          "t": "You should keep an eye on the driver behind you",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Si vous allez conduire un véhicule sur un terrain rugueux (off-road), vous devez:",
      "opts": [
        {
          "t": "Augmenter un peu votre vitesse",
          "ok": false
        },
        {
          "t": "Prendre vos précautions et planifier votre route en avance",
          "ok": true
        },
        {
          "t": "Veiller sur ce qui se passe derrière vous",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 57,
    "cat": "Law",
    "ar": {
      "q": "التواصل عن طريق التقاء النظر بين السائقين عند التقاطع:",
      "opts": [
        {
          "t": "هو أمر محظور على السائقين",
          "ok": false
        },
        {
          "t": "يساعد على حل الالتباس المروري بين السائقين",
          "ok": true
        },
        {
          "t": "هو من أنواع التنبه",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Eye contact at the intersection:",
      "opts": [
        {
          "t": "Helps drivers avoid misunderstandings",
          "ok": true
        },
        {
          "t": "Is a sort of alert",
          "ok": false
        },
        {
          "t": "Is a forum for drivers get to know one another",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Le contact visuel entre les conducteurs sur un croisement:",
      "opts": [
        {
          "t": "Aide les conducteurs à éviter la confusion routière",
          "ok": true
        },
        {
          "t": "Est une sorte d’avertissement",
          "ok": false
        },
        {
          "t": "Est interdit",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 58,
    "cat": "Law",
    "ar": {
      "q": "لمنع الحوادث يقع على سائق المركبة أن يتفادى قدر استطاعته:",
      "opts": [
        {
          "t": "الرجوع بمركبته إلى الخلف",
          "ok": true
        },
        {
          "t": "التوقف التدريجي",
          "ok": false
        },
        {
          "t": "غسل مركبته على الطريق",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "As a safety driving rule and whenever possible, the driver should avoid:",
      "opts": [
        {
          "t": "Washing his vehicle frequently",
          "ok": false
        },
        {
          "t": "Reversing",
          "ok": true
        },
        {
          "t": "Slowing down gradually",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Pour éviter les accidents, le conducteur doit éviter autant que possible:",
      "opts": [
        {
          "t": "De laver son véhicule sur la route",
          "ok": false
        },
        {
          "t": "La marche arrière",
          "ok": true
        },
        {
          "t": "La décélération progressive",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 59,
    "cat": "Law",
    "ar": {
      "q": "يلزمك القانون بإعطاء الأفضلية:",
      "opts": [
        {
          "t": "للحافلات المدرسية المستخدمة لأنوار التحذير.",
          "ok": true
        },
        {
          "t": "للسائقات",
          "ok": false
        },
        {
          "t": "للمركبات المسرعة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "By law, the driver should yield the right of way to:",
      "opts": [
        {
          "t": "For women drivers",
          "ok": false
        },
        {
          "t": "Speeding vehicle",
          "ok": false
        },
        {
          "t": "Bus Schools flashing their hazard lights",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Selon la loi, le conducteur doit céder la priorité:",
      "opts": [
        {
          "t": "Aux femmes qui conduisent",
          "ok": false
        },
        {
          "t": "Au véhicule qui roule à grande vitesse",
          "ok": false
        },
        {
          "t": "À l’autocar qui a allumé les feux de détresse",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 60,
    "cat": "Safety",
    "ar": {
      "q": "يلزم القانون مجمل السائقين بإعطاء الأفضلية للمركبات:",
      "opts": [
        {
          "t": "الموجودة داخل المستديرة",
          "ok": true
        },
        {
          "t": "الداخلة إلى المستديرة",
          "ok": false
        },
        {
          "t": "الموجودة إلى يمين المركبة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "By law, the driver should yield the right of way to:",
      "opts": [
        {
          "t": "Vehicles that are already in the roundabout",
          "ok": true
        },
        {
          "t": "Vehicles that are entering a roundabout",
          "ok": false
        },
        {
          "t": "Vehicles located to the right of the vehicle",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Selon la loi, le conducteur doit céder la priorité:",
      "opts": [
        {
          "t": "Au véhicule qui est déjà dans le rond point",
          "ok": true
        },
        {
          "t": "Au véhicule qui prend le rond point",
          "ok": false
        },
        {
          "t": "Au véhicule à sa droite",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 61,
    "cat": "Safety",
    "ar": {
      "q": "القانون يسمح بتركين المركبة (إيقافها وتركها) بشكل مواز للرصيف على طريق ذو مسلكين متعاكسين:",
      "opts": [
        {
          "t": "على يمين اتجاه سير المركبة",
          "ok": true
        },
        {
          "t": "لا تهتم الجهة طالما أنها لا تعيق حركة السير",
          "ok": false
        },
        {
          "t": "على يسار الطريق",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "It is legal to parallel park a vehicle to the pavement on a single-lane two-way street:",
      "opts": [
        {
          "t": "To the right of the direction of driving for the vehicle",
          "ok": true
        },
        {
          "t": "Doesn’t matter as long as it doesn’t hinder traffic",
          "ok": false
        },
        {
          "t": "To the left of the road",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "La loi permet de garer le véhicule près de la chaussée sur une route à deux voies de sens opposés:",
      "opts": [
        {
          "t": "À droite, selon le sens de circulation du véhicule",
          "ok": true
        },
        {
          "t": "N’importe où,pourvu qu’il ne gêne pas la circulation",
          "ok": false
        },
        {
          "t": "À gauche",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 62,
    "cat": "Law",
    "ar": {
      "q": "إسراف سائق المركبة في الطعام:",
      "opts": [
        {
          "t": "يمكنه من القيادة بشكل أسلم",
          "ok": false
        },
        {
          "t": "يسبب له البلادة وصعوبة في اتخاذ القرارات الصائبة خلال القيادة",
          "ok": true
        },
        {
          "t": "يمكنه من القيادة على سرعات عالية جدا",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Excessive eating:",
      "opts": [
        {
          "t": "Helps the driver drive more safely",
          "ok": false
        },
        {
          "t": "Will impair the driver’s ability to react properly and make the right decisions",
          "ok": true
        },
        {
          "t": "Will allow the driver to maintain control of his vehicle while driving at very high speeds",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Manger excessivement:",
      "opts": [
        {
          "t": "Permet au conducteur de mieux conduire",
          "ok": false
        },
        {
          "t": "Rend le conducteur passif et diminue son réflexe",
          "ok": true
        },
        {
          "t": "Permet au conducteur de conduire plus vite",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 63,
    "cat": "Law",
    "ar": {
      "q": "قلة النوم لسائق المركبة:",
      "opts": [
        {
          "t": "تساعده على تحسين ردة فعله",
          "ok": false
        },
        {
          "t": "تبطئ ردات فعله أثناء القيادة وتسبب له فقدان طفيف للذاكرة",
          "ok": true
        },
        {
          "t": "تساعده على الانتباه",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Insufficient sleeping:",
      "opts": [
        {
          "t": "Helps improve reaction",
          "ok": false
        },
        {
          "t": "Slows down his reactions during driving and causes him a slight loss of memory",
          "ok": true
        },
        {
          "t": "Helps him to be alert",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Le manque de sommeil:",
      "opts": [
        {
          "t": "Améliore le réflexe du conducteur",
          "ok": false
        },
        {
          "t": "Diminue le réflexe du conducteur et affaiblit sa mémoire",
          "ok": true
        },
        {
          "t": "Permet au conducteur de se concentrer",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 64,
    "cat": "Law",
    "ar": {
      "q": "خلال الرحلات الطويلة، على سائق المركبة أن يتوقف للراحة كل:",
      "opts": [
        {
          "t": "4 ساعات",
          "ok": true
        },
        {
          "t": "10 ساعات",
          "ok": false
        },
        {
          "t": "8 ساعات",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "In long trips, the driver must stop for rest every:",
      "opts": [
        {
          "t": "10 hours",
          "ok": false
        },
        {
          "t": "8 hours",
          "ok": false
        },
        {
          "t": "4 hours",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Dans les longs trajets, le conducteur doit s’arrêter chaque:",
      "opts": [
        {
          "t": "10 heures",
          "ok": false
        },
        {
          "t": "8 heures",
          "ok": false
        },
        {
          "t": "4 heures",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 65,
    "cat": "Law",
    "ar": {
      "q": "خلال الرحلات الطويلة، من الأفضل لسائق المركبة أن يتوقف للراحة كل:",
      "opts": [
        {
          "t": "900 كلم",
          "ok": false
        },
        {
          "t": "750 كلم",
          "ok": false
        },
        {
          "t": "250 كلم",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "In long trips, the driver must stop for rest around every:",
      "opts": [
        {
          "t": "250 kilometers",
          "ok": true
        },
        {
          "t": "750 kilometers",
          "ok": false
        },
        {
          "t": "900 kilometers",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Dans les longs trajets, le conducteur doit s’arrêter chaque:",
      "opts": [
        {
          "t": "250 kilometres",
          "ok": true
        },
        {
          "t": "750 kilometres",
          "ok": false
        },
        {
          "t": "900 kilometres",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 66,
    "cat": "Law",
    "ar": {
      "q": "تأثير الكحول على سائق المركبة أثناء القيادة:",
      "opts": [
        {
          "t": "يمكن أن يكون قاتلا للسائقين وللآخرين",
          "ok": true
        },
        {
          "t": "يشكل خطراً على الآخرين فقط",
          "ok": false
        },
        {
          "t": "يشكل خطراً على السائق",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Driving under the influence of alcohol:",
      "opts": [
        {
          "t": "Endangers the driver",
          "ok": false
        },
        {
          "t": "Endangers driver’s life as well as the lives of others",
          "ok": true
        },
        {
          "t": "Endangers others’ lives only",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Conduire sous l’influence de l’alcool:",
      "opts": [
        {
          "t": "Met en danger la vie du conducteur",
          "ok": false
        },
        {
          "t": "Met en danger la vie du conducteur et celle des autres usagers de la route",
          "ok": true
        },
        {
          "t": "Met en danger la vie des usagers de la route seulement",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 67,
    "cat": "Law",
    "ar": {
      "q": "خلال الرحلات الطويلة، على سائق المركبة أن:",
      "opts": [
        {
          "t": "يتناول عقاقير اليقظة باستمرار",
          "ok": false
        },
        {
          "t": "يستمر بالقيادة دون التوقف للاستراحة",
          "ok": false
        },
        {
          "t": "يتجنب عقاقير اليقظة كلياً",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "During very long trips, the driver should:",
      "opts": [
        {
          "t": "Never consume amphetamines to stay awake",
          "ok": true
        },
        {
          "t": "Consume amphetamines regularly",
          "ok": false
        },
        {
          "t": "Continue driving without rest",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Durant les longs trajets, le conducteur:",
      "opts": [
        {
          "t": "Ne doit jamais prendre des amphétamines pour rester éveillé",
          "ok": true
        },
        {
          "t": "Doit prendre des amphétamines de façon régulière",
          "ok": false
        },
        {
          "t": "Continuer à rouler sans se reposer",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 68,
    "cat": "Law",
    "ar": {
      "q": "أفضل وسيلة ليعرف السائق مدى تأثير الدواء الطبي على القيادة هي أن:",
      "opts": [
        {
          "t": "يسأل أحد السائقين المجربين",
          "ok": false
        },
        {
          "t": "يسأل الطبيب المعالج أو الصيدلي",
          "ok": true
        },
        {
          "t": "يجربه على سائق آخر",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "The best way for a driver to know how a medical drug affects his driving is to:",
      "opts": [
        {
          "t": "Check with another driver",
          "ok": false
        },
        {
          "t": "Check with his physician",
          "ok": true
        },
        {
          "t": "Test it on another driver",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "La meilleure façon de connaître l’effet d’un médicament sur la capacité de conduire est de:",
      "opts": [
        {
          "t": "Poser la question à un autre conducteur",
          "ok": false
        },
        {
          "t": "Poser la question au médecin ou au pharmacien",
          "ok": true
        },
        {
          "t": "Le tester sur un autre conducteur",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 69,
    "cat": "Law",
    "ar": {
      "q": "تناول الكحول أو المخدرات أثناء القيادة يولد لدى السائق شعوراً زائفا:",
      "opts": [
        {
          "t": "بالخوف",
          "ok": false
        },
        {
          "t": "بالشجاعة والإقدام",
          "ok": true
        },
        {
          "t": "بالغضب",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Driving under the influence of alcohol or drugs causes the driver a false feeling of:",
      "opts": [
        {
          "t": "Outrage",
          "ok": false
        },
        {
          "t": "Courage and boldness",
          "ok": true
        },
        {
          "t": "Fear",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Rouler sous l’influence de l’alcool et des drogues crée chez le conducteur un faux sentiment:",
      "opts": [
        {
          "t": "De colère",
          "ok": false
        },
        {
          "t": "De courage et d’audace",
          "ok": true
        },
        {
          "t": "De peur",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 70,
    "cat": "Law",
    "ar": {
      "q": "عندما تريد أن تتجاوز بمركبتك مركبة أخرى، عليك أن:",
      "opts": [
        {
          "t": "تتبع إرشادات سائق هذه المركبة لك بواسطة إشاراته الضوئية",
          "ok": false
        },
        {
          "t": "لا تعتمد أبدا على إرشادات سائق هذه المركبة",
          "ok": true
        },
        {
          "t": "تتبع إرشادات سائق المركبة التي خلفك مباشرة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "When you are about to overtake another vehicle, you should:",
      "opts": [
        {
          "t": "Never depend on that vehicle’s driver hand gestures",
          "ok": true
        },
        {
          "t": "Check the signals od the driver behind you",
          "ok": false
        },
        {
          "t": "Rely on that vehicle light signals",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Lorsque vous êtes sur le point de dépasser un véhicule,",
      "opts": [
        {
          "t": "Ne devez jamais compter sur les instructions du conducteur de ce véhicule",
          "ok": true
        },
        {
          "t": "Compter sur les instructions du conducteur du véhicule derrière vous",
          "ok": false
        },
        {
          "t": "Vous devez compter sur les instructions du conducteur de ce véhicule à travers les clignoteurs",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 71,
    "cat": "Law",
    "ar": {
      "q": "على كل سائق مركبة ثقيلة أن ينتبه إلى عرض مركبته خاصة:",
      "opts": [
        {
          "t": "عند دخوله في مكان ضيق",
          "ok": true
        },
        {
          "t": "عند أخذه قسطاً من الراحة",
          "ok": false
        },
        {
          "t": "عند تحميل المركبة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Every heavy vehicle driver should be careful about his vehicle width especially when he:",
      "opts": [
        {
          "t": "Enters narrow places",
          "ok": true
        },
        {
          "t": "Stops for some rest",
          "ok": false
        },
        {
          "t": "Loads his cargo",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Le conducteur du poids lourd doit prendre en considération la largeur de son véhicule",
      "opts": [
        {
          "t": "Lorsqu’il entre dans un endroit étroit",
          "ok": true
        },
        {
          "t": "Lorsqu’il s’arrête pour la sieste",
          "ok": false
        },
        {
          "t": "Pendant le chargement du véhicule",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 72,
    "cat": "Law",
    "ar": {
      "q": "إذا أراد سائق المركبة الثقيلة أن يرجع إلى الخلف، عليه أن يعتمد على معلومات:",
      "opts": [
        {
          "t": "شخص مساعد",
          "ok": true
        },
        {
          "t": "الكاميرا الخلفية",
          "ok": false
        },
        {
          "t": "المرايا",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "When reversing, the driver of a heavy vehicle should depend on information:",
      "opts": [
        {
          "t": "From a rear view camera",
          "ok": false
        },
        {
          "t": "From mirrors",
          "ok": false
        },
        {
          "t": "From driving assistant",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Si le conducteur du poids lourd veut faire marche arrière il doit compter sur:",
      "opts": [
        {
          "t": "La caméra arrière",
          "ok": false
        },
        {
          "t": "Les rétroviseurs",
          "ok": false
        },
        {
          "t": "Quelqu’un qui l’aide",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 73,
    "cat": "Law",
    "ar": {
      "q": "بعد ملء الصهريج بالحمولة، على سائقه أن يتأكد من أن:",
      "opts": [
        {
          "t": "صمامات الإفراغ مغلقة بإحكام",
          "ok": false
        },
        {
          "t": "كل أغطية الخزانات وصمامات الإفراغ مغلقة بإحكام",
          "ok": true
        },
        {
          "t": "أغطية الخزانات مغلقة بإحكام",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "After filling up a tanker, the driver should check that:",
      "opts": [
        {
          "t": "All the lids and release valves are securely fastened",
          "ok": true
        },
        {
          "t": "Some of the lids are securely fastened",
          "ok": false
        },
        {
          "t": "All release valves are securely fastened",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Après le remplissage d’un camion-citerne, le conducteur doit:",
      "opts": [
        {
          "t": "Vérifier que tous les couvercles et toutes les valves de vidange sont bien fermés",
          "ok": true
        },
        {
          "t": "Vérifier que les couvercles sont bien fermées",
          "ok": false
        },
        {
          "t": "Vérifier que les valves de vidange sont bien fermées",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 74,
    "cat": "Law",
    "ar": {
      "q": "تتأمن الحماية الحقيقة لسائق الدراجة النارية عن طريق:",
      "opts": [
        {
          "t": "ارتدائه للملابس الخاصة براكبي الدراجات النارية",
          "ok": true
        },
        {
          "t": "القيادة على الإطار الخلفي فقط",
          "ok": false
        },
        {
          "t": "تأكد من وجود تأمين على الدراجة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "The motorcyclist can protect himself by:",
      "opts": [
        {
          "t": "Ensure that there is insurance on the motorcycle",
          "ok": false
        },
        {
          "t": "Wearing motorcycle protective gear",
          "ok": true
        },
        {
          "t": "Driving the motorcycle on one wheel",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "La vrai protection du motocycliste est assurée par:",
      "opts": [
        {
          "t": "Le contrat d’assurance",
          "ok": false
        },
        {
          "t": "La tenue protectrice",
          "ok": true
        },
        {
          "t": "La circulation sur une seule roue",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 75,
    "cat": "Law",
    "ar": {
      "q": "البدلات الواقية الجلدية الخاصة براكبي الدراجات النارية لها قدرة على مقاومة:",
      "opts": [
        {
          "t": "الاحتكاك بالحصى والإسفلت عند السقوط",
          "ok": true
        },
        {
          "t": "الحريق",
          "ok": false
        },
        {
          "t": "القيادة السريعة بين المركبات",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "The motorcycle protective leather suit can resist:",
      "opts": [
        {
          "t": "Fire",
          "ok": false
        },
        {
          "t": "Friction with asphalt and small stones",
          "ok": true
        },
        {
          "t": "Driving fast and straddling lanes",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "La tenue en cuir du motocycliste est résistante:",
      "opts": [
        {
          "t": "Au feu",
          "ok": false
        },
        {
          "t": "À la friction avec l’asphalte et les cailloux",
          "ok": true
        },
        {
          "t": "À la circulation rapide et le dépassement des voies",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 76,
    "cat": "Law",
    "ar": {
      "q": "ارتداء سائق الدراجة النارية للقفازات الخاصة بالدراجات النارية يؤمن له:",
      "opts": [
        {
          "t": "حماية اليدين من الإصابة ومن البرد",
          "ok": true
        },
        {
          "t": "الحماية القانونية واعتراف شركات التأمين عند حصول اصطدام",
          "ok": false
        },
        {
          "t": "التحكم بالمقود على المنحنيات",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Motorcycle gloves protect:",
      "opts": [
        {
          "t": "Better control of steering in slopes",
          "ok": false
        },
        {
          "t": "The hands from cold and injuries",
          "ok": true
        },
        {
          "t": "The body from cold",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Lorsque le motocycliste met des gants,",
      "opts": [
        {
          "t": "il peut mieux contrôler le volant sur les descentes",
          "ok": false
        },
        {
          "t": "ses mains sont protégées du froid et des blessures",
          "ok": true
        },
        {
          "t": "il est couvert par la loi et par les compagnies d’assurance en cas d’accident",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 77,
    "cat": "Law",
    "ar": {
      "q": "انتعال راكب الدراجة النارية للحذاء الخاص براكبي الدراجات النارية يؤمن له حماية:",
      "opts": [
        {
          "t": "الركبة والفخذ من الماء البرد",
          "ok": false
        },
        {
          "t": "الأرجل من الغبار",
          "ok": false
        },
        {
          "t": "القدمين والقصبة من الإصابة، ومن الماء والبرد",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "Motorcycle boots protect:",
      "opts": [
        {
          "t": "The knees and thighs from cold",
          "ok": false
        },
        {
          "t": "The feet from dust",
          "ok": false
        },
        {
          "t": "The feet from injury, water, and cold",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Lorsque le motocycliste met les bottes protectrices, cela protège:",
      "opts": [
        {
          "t": "Ses cuisses et ses genoux du vent et de l’eau",
          "ok": false
        },
        {
          "t": "Ses pieds de la poussière",
          "ok": false
        },
        {
          "t": "Ses pieds des blessures, du froid, et de l’eau",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 78,
    "cat": "Law",
    "ar": {
      "q": "ارتداء سائق الدراجة النارية لواقي العمود الفقري الخاص براكبي الدراجات النارية، يؤمن له حماية:",
      "opts": [
        {
          "t": "الصدر والبطن، من الحر والبرد",
          "ok": false
        },
        {
          "t": "العمود الفقري والنخاع الشوكي، من المطر",
          "ok": false
        },
        {
          "t": "العمود الفقري والنخاع الشوكي، من الإصابة",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "The spine protective suit protect:",
      "opts": [
        {
          "t": "The chest and abdomen from heat and cold",
          "ok": false
        },
        {
          "t": "The spine and spinal cord from the rain",
          "ok": false
        },
        {
          "t": "The spine and spinal cord from injury",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Lorsque le motocycliste met la tenue protectrice de la colonne vertébrale, cela protège:",
      "opts": [
        {
          "t": "La poitrine et l’abdomen de la chaleur et du froid",
          "ok": false
        },
        {
          "t": "Sa colonne vertébrale et sa moelle épinière de la pluie",
          "ok": false
        },
        {
          "t": "Sa colonne vertébrale et sa moelle épinière des blessures",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 79,
    "cat": "Law",
    "ar": {
      "q": "ارتداء سائق الدراجة النارية للنظارات الواقية الخاصة براكبي الدراجات النارية، يؤمن له حماية:",
      "opts": [
        {
          "t": "الأذنين من البرد",
          "ok": false
        },
        {
          "t": "العينين من الريح والرمال والأمطار والحشرات",
          "ok": true
        },
        {
          "t": "العينين من ذرف الدموع",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "The protective eye glasses protect:",
      "opts": [
        {
          "t": "Ears from cold",
          "ok": false
        },
        {
          "t": "Eyes from rain, wind sand, and insects",
          "ok": true
        },
        {
          "t": "Eyes from crying",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Lorsque le motocycliste met des lunettes protectrices, cela protège:",
      "opts": [
        {
          "t": "Les oreilles du froid",
          "ok": false
        },
        {
          "t": "Les yeux du vent, de la pluie, du sable et des insectes",
          "ok": true
        },
        {
          "t": "Les yeux de l’écoulement des larmes",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 80,
    "cat": "Safety",
    "ar": {
      "q": "الخوذة الواقية الخاصة براكبي الدراجات النارية تؤمن للسائق حماية:",
      "opts": [
        {
          "t": "العمود الفقري",
          "ok": false
        },
        {
          "t": "حاسة السمع من ضوضاء السير",
          "ok": false
        },
        {
          "t": "الرأس من الإصابات القاتلة",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "The motorcyclist helmet protects:",
      "opts": [
        {
          "t": "The hearing sense from traffic noise",
          "ok": false
        },
        {
          "t": "From fatal head injuries",
          "ok": true
        },
        {
          "t": "The spine",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Le casque du motocycliste protège:",
      "opts": [
        {
          "t": "ses oreilles du bruit",
          "ok": false
        },
        {
          "t": "sa tête des blessures mortelles",
          "ok": true
        },
        {
          "t": "sa colonne vertébrale",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 81,
    "cat": "Safety",
    "ar": {
      "q": "عدم ارتداء سائق الدراجة النارية للخوذة أثناء القيادة، أو ارتداؤه مع ربطها جزئياً أو عدم ربطها بالمطلق:",
      "opts": [
        {
          "t": "يعتبر عملاً طبيعياً",
          "ok": false
        },
        {
          "t": "يعتبر مخالفة قانونية",
          "ok": true
        },
        {
          "t": "يعتبر تصرفاً قانونياً",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "If the motorcyclist wears the helmet improperly or fails to wear it while driving, this behavior:",
      "opts": [
        {
          "t": "Is illegal",
          "ok": true
        },
        {
          "t": "Is legal",
          "ok": false
        },
        {
          "t": "Is normal",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "En conduisant, si le motocycliste ne met pas le casque ou s’il le met incorrectement, ceci est:",
      "opts": [
        {
          "t": "Illégal",
          "ok": true
        },
        {
          "t": "Légal",
          "ok": false
        },
        {
          "t": "Normal",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 82,
    "cat": "Safety",
    "ar": {
      "q": "مجرد حمل الخوذة الخاصة براكبي الدراجات النارية دون ارتدائها وربطها بشكل صحيح أثناء القيادة:",
      "opts": [
        {
          "t": "يعفي السائق من المساءلة القانونية",
          "ok": false
        },
        {
          "t": "لا يعفي السائق من المساءلة القانونية",
          "ok": true
        },
        {
          "t": "هو تصرف منطقي من قبل السائق",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "If the motorcyclist just carries the helmet but does not wear it while driving, the behavior:",
      "opts": [
        {
          "t": "Is wise",
          "ok": false
        },
        {
          "t": "Give the motorcyclist legal protection",
          "ok": false
        },
        {
          "t": "Does not give the motorcyclist legal protection",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "En circulant, si le motocycliste tient le casque sans le porter, ce comportement:",
      "opts": [
        {
          "t": "est très logique",
          "ok": false
        },
        {
          "t": "Lève la responsabilité juridique du conducteur",
          "ok": false
        },
        {
          "t": "Ne lève pas la responsabilité juridique du conducteur",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 83,
    "cat": "Law",
    "ar": {
      "q": "أثناء القيادة الليلية، يجب على سائق الدراجة النارية ارتداء:",
      "opts": [
        {
          "t": "ملابس عادية داكنة اللون",
          "ok": false
        },
        {
          "t": "بدلة فوسفورية خاصة",
          "ok": true
        },
        {
          "t": "ملابس رياضية",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "While driving at night, the motorcyclist should wear:",
      "opts": [
        {
          "t": "A sports outfit",
          "ok": false
        },
        {
          "t": "Dark colors",
          "ok": false
        },
        {
          "t": "A fluorescent suit",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "En circulant la nuit, le motocycliste doit mettre une tenue:",
      "opts": [
        {
          "t": "De sport",
          "ok": false
        },
        {
          "t": "Sombre",
          "ok": false
        },
        {
          "t": "Fluorescente",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 84,
    "cat": "Law",
    "ar": {
      "q": "ينصح سائق الدراجة النارية أثناء القيادة، ومن أجل تمكين الآخرين من رؤيته ليلاً، أن:",
      "opts": [
        {
          "t": "يضع شرائط أو إشارات عاكسة للضوء",
          "ok": true
        },
        {
          "t": "يطفئ أنواره ويضع إشارات عاكسة للضوء",
          "ok": false
        },
        {
          "t": "يعمل على جعل فرامله تصدر صريراً",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "To be seen while driving at night, the motorcyclist is advised to:",
      "opts": [
        {
          "t": "Attach luminous stripes",
          "ok": true
        },
        {
          "t": "Turn off his lights and attach luminous stripes",
          "ok": false
        },
        {
          "t": "Make squeaking noise with his brakes",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Pour être vu en circulant la nuit, il est conseillé au motocycliste:",
      "opts": [
        {
          "t": "De mettre des signaux ou des bandes phosphorescentes",
          "ok": true
        },
        {
          "t": "D’éteindre les feux et de mettre des signaux ou des bandes phosphorescentes",
          "ok": false
        },
        {
          "t": "De faire du bruit avec les freins",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 85,
    "cat": "Law",
    "ar": {
      "q": "إذا كانت الدراجة النارية مجهزة بنظام فراملي هيدروليكي، فيجب دورياً:",
      "opts": [
        {
          "t": "ضبط عيار سلك الفرامل",
          "ok": false
        },
        {
          "t": "فحص مستوى زيت الفرامل",
          "ok": true
        },
        {
          "t": "التخفيف من استعمال الفرامل",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "If the motorcycle is equipped with a hydraulic brake system, then the driver should periodically:",
      "opts": [
        {
          "t": "Check the level of brake line",
          "ok": false
        },
        {
          "t": "Limit the use of brakes",
          "ok": false
        },
        {
          "t": "Check the level of brake fluid",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Si le motocycle est équipé d’un système de freinage hydraulique, le motocycliste doit régulièrement:",
      "opts": [
        {
          "t": "Régler la tension du fil",
          "ok": false
        },
        {
          "t": "Diminuer l’utilisation des freins",
          "ok": false
        },
        {
          "t": "Vérifier le niveau du lubrifiant des freins",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 86,
    "cat": "Law",
    "ar": {
      "q": "لا يجب أن يقل الحد الأدنى لعمق النقوشات على إطار الدراجة النارية عن:",
      "opts": [
        {
          "t": "6 مليمتر",
          "ok": false
        },
        {
          "t": "3 مليمتر",
          "ok": true
        },
        {
          "t": "5 مليمتر",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "The tread depth of the motorcycle tires should not be less than:",
      "opts": [
        {
          "t": "3 millimeters",
          "ok": true
        },
        {
          "t": "6 millimeters",
          "ok": false
        },
        {
          "t": "5 millimeters",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "La profondeur des gravures sur les pneus du motocycle doit au moins être de:",
      "opts": [
        {
          "t": "3 millimetres",
          "ok": true
        },
        {
          "t": "6 millimetres",
          "ok": false
        },
        {
          "t": "5 millimetres",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 87,
    "cat": "Law",
    "ar": {
      "q": "يجب على سائق الدراجة النارية، ولكي يستطيع توجيه المقود دون صعوبة، أن:",
      "opts": [
        {
          "t": "يجلس بعيداً عن المقود",
          "ok": false
        },
        {
          "t": "يجلس قريباً من المقود",
          "ok": true
        },
        {
          "t": "يمسك المقود بيد واحدة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "In order to steer the motorcycle freely, the driver should:",
      "opts": [
        {
          "t": "Sit away from the steering grips",
          "ok": false
        },
        {
          "t": "Sit close to the steering grips",
          "ok": true
        },
        {
          "t": "Hold the steering grips with one hand",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Pour manipuler facilement son guidon, le motocycliste doit:",
      "opts": [
        {
          "t": "S’asseoir loin du guidon",
          "ok": false
        },
        {
          "t": "S’asseoir près du guidon",
          "ok": true
        },
        {
          "t": "Tenir le guidon avec une seule main",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 88,
    "cat": "Law",
    "ar": {
      "q": "حتى لا تزيد السرعة عن طريق الخطأ أثناء القيادة، عليك أن تمسك قبضة مقود الدراجة النارية بحيث يكون معصم يدك:",
      "opts": [
        {
          "t": "اليمنى إلى الأعلى",
          "ok": false
        },
        {
          "t": "اليسرى إلى الأعلى",
          "ok": false
        },
        {
          "t": "اليمنى إلى الأسفل",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "In order to avoid unintended speed increase, the motorcyclist should hold the steering grip in such a way that his:",
      "opts": [
        {
          "t": "Right wrist is upwards",
          "ok": false
        },
        {
          "t": "Left wrist is upwards",
          "ok": false
        },
        {
          "t": "Right wrist is downwards",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Pour éviter tout accélération incontrôlée, le motocycliste doit tenir le guidon:",
      "opts": [
        {
          "t": "Avec le poignet droit tourné vers le haut",
          "ok": false
        },
        {
          "t": "Avec le poignet gauche tourné vers le haut",
          "ok": false
        },
        {
          "t": "Avec le poignet droit tourné vers le bas",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 89,
    "cat": "Law",
    "ar": {
      "q": "تكون الفرامل ذات فاعلية قصوى عندما يستخدم سائق الدراجة النارية:",
      "opts": [
        {
          "t": "الفرامل الخلفية فقط",
          "ok": false
        },
        {
          "t": "الفرامل الخلفية والأمامية",
          "ok": true
        },
        {
          "t": "قدمه بالضغط بها على الإسفلت",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "For motorcycles, the braking process is most effective when the motorcyclist uses:",
      "opts": [
        {
          "t": "Back brakes only",
          "ok": false
        },
        {
          "t": "Both back and front brakes",
          "ok": true
        },
        {
          "t": "His feet, by pressing them on the asphalt",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Le freinage est plus efficace lorsque le motocycliste utilise:",
      "opts": [
        {
          "t": "Les freins arrière seulement",
          "ok": false
        },
        {
          "t": "Les freins avant et arrière",
          "ok": true
        },
        {
          "t": "Son pied, en l’appuyant sur l’asphalte de la route",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 90,
    "cat": "Law",
    "ar": {
      "q": "لتجنب الانزلاق عند استخدام فرامل الدراجة النارية، يجب أن تكون هذه الدراجة منطلقة:",
      "opts": [
        {
          "t": "في منعطف",
          "ok": false
        },
        {
          "t": "بسرعة مناسبة",
          "ok": true
        },
        {
          "t": "باتجاه مستقيم",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "For motorcycles to avoid skidding while severe braking, the motorcycle should be:",
      "opts": [
        {
          "t": "At an intersection",
          "ok": false
        },
        {
          "t": "In a curve",
          "ok": false
        },
        {
          "t": "In a straight direction",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Pour éviter le dérapage lors d’un freinage sévère, le motocycliste doit:",
      "opts": [
        {
          "t": "Garder une direction droite",
          "ok": false
        },
        {
          "t": "Prendre un virage",
          "ok": false
        },
        {
          "t": "Rouler à la bonne vitesse",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 91,
    "cat": "Law",
    "ar": {
      "q": "هناك سببان رئيسيان لانزلاق الدراجة النارية أثناء القيادة وهما:",
      "opts": [
        {
          "t": "المحرك السريع والمقود المرتفع",
          "ok": false
        },
        {
          "t": "سطح الطريق الزلق وردة الفعل العصبية",
          "ok": true
        },
        {
          "t": "السرعة البطيئة وترس سرعة منخفض",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Two causes for a motorcycle to skid on the road:",
      "opts": [
        {
          "t": "Low speed and low gear",
          "ok": false
        },
        {
          "t": "Broken lights and weak battery",
          "ok": false
        },
        {
          "t": "Slippery road and nervous reaction",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Deux conditions simultanées causent le dérapage du motocycle:",
      "opts": [
        {
          "t": "Conduire lentement avec une petite vitesse d’embrayage",
          "ok": false
        },
        {
          "t": "Un moteur qui tourne rapidement et un guidon élevé",
          "ok": false
        },
        {
          "t": "Une surface glissante et un réflexe nerveux du conducteur",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 92,
    "cat": "Law",
    "ar": {
      "q": "عندما تقود دراجتك النارية ليلا عليك أن:",
      "opts": [
        {
          "t": "تخفف سرعتك وتترك مسافة توقف أقل",
          "ok": false
        },
        {
          "t": "تخفف سرعتك وتترك مسافة توقف أكبر",
          "ok": true
        },
        {
          "t": "تزيد سرعتك وتستعمل الضوء المنخفض",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "While driving your motorcycle at night, you should drive:",
      "opts": [
        {
          "t": "Slowly and maintain a shorter stopping distance",
          "ok": false
        },
        {
          "t": "Slowly and maintain a longer stopping distance",
          "ok": true
        },
        {
          "t": "Fast, with your low beam on",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "En conduisant votre motocycle la nuit, vous devez:",
      "opts": [
        {
          "t": "Rouler lentement et laisser une courte distance de sécurité",
          "ok": false
        },
        {
          "t": "Rouler lentement et laisser une longue distance de sécurité",
          "ok": true
        },
        {
          "t": "Rouler rapidement et allumer les feux de croisement",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 93,
    "cat": "Law",
    "ar": {
      "q": "عادة ما يكون سبب الردف بالدراجة النارية أثناء السير:",
      "opts": [
        {
          "t": "توزيع سيئ للحمولة",
          "ok": false
        },
        {
          "t": "التواء عجلة واحدة أو إطار واحد على الأقل",
          "ok": true
        },
        {
          "t": "دوران العجلتان على المحور نفسه",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "When the motorcycle vibrates in motion, it is often due to:",
      "opts": [
        {
          "t": "Uneven rotation of a least one wheel or one tire",
          "ok": true
        },
        {
          "t": "Even rotation of both wheels and both tires",
          "ok": false
        },
        {
          "t": "Bad distribution of the load",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Souvent, la motocyclette vibre durant la circulation en raison de:",
      "opts": [
        {
          "t": "la déviation dau moins une roue ou un pneu",
          "ok": true
        },
        {
          "t": "la rotation coaxiale des deux roues",
          "ok": false
        },
        {
          "t": "la mauvaise distribution du poids",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 94,
    "cat": "Law",
    "ar": {
      "q": "من الأسباب المؤدية إلى تدهور الدراجة النارية هي وجود:",
      "opts": [
        {
          "t": "وجود حفر على الطريق",
          "ok": false
        },
        {
          "t": "زيوت وحصى على سطح الطريق",
          "ok": false
        },
        {
          "t": "السرعة غير المناسبة",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "One of the main causes for motorcycle crash is the presence of:",
      "opts": [
        {
          "t": "Oil and pebbles on the road surface",
          "ok": false
        },
        {
          "t": "Inappropriate speed",
          "ok": true
        },
        {
          "t": "Policemen and traffic lights",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Une des causes principales des accidents de motocycle est la présence:",
      "opts": [
        {
          "t": "de l’huile et des cailloux sur la route",
          "ok": false
        },
        {
          "t": "la vitesse inadaptée",
          "ok": true
        },
        {
          "t": "de creux et de trous sur la route",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 95,
    "cat": "Law",
    "ar": {
      "q": "لكي تتفادى الحادث بدراجتك النارية عند التقاطعات يجب عليك أن:",
      "opts": [
        {
          "t": "تخفف سرعتك وتتخذ المسرب الصحيح",
          "ok": true
        },
        {
          "t": "تعتمد على المرايا",
          "ok": false
        },
        {
          "t": "تمر عن يمين المركبات المتوقفة على التقاطع",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "To avoid motorcycle accidents at intersections you should:",
      "opts": [
        {
          "t": "Slow down and move to the appropriate lane",
          "ok": true
        },
        {
          "t": "Depend on your mirrors",
          "ok": false
        },
        {
          "t": "Overtake from the right of the vehicles stopped at the intersection",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Pour éviter d’être heurté sur une intersection, le motocycliste doit:",
      "opts": [
        {
          "t": "Ralentir et choisir la voie convenable",
          "ok": true
        },
        {
          "t": "Compter sur les miroirs",
          "ok": false
        },
        {
          "t": "Paser à la droite des véhicules garés sur l’intersection.",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 97,
    "cat": "Law",
    "ar": {
      "q": "عندما تتجاوز بدراجتك النارية عن يسار مركبة ما أمامك، عليك الانتباه أن هذه المركبة قد:",
      "opts": [
        {
          "t": "تشغل إشارات التحذير",
          "ok": false
        },
        {
          "t": "تنعطف يساراً فجأة",
          "ok": true
        },
        {
          "t": "تخفف سرعتها تدريجيا",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "When you overtake with your motorcycle a vehicle from the left side, you should always remember that this vehicle may:",
      "opts": [
        {
          "t": "Decrease its speed gradually",
          "ok": false
        },
        {
          "t": "Turn on its hazard lights",
          "ok": false
        },
        {
          "t": "Swerve left suddenly",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Quand vous dépassez un véhicule à gauche avec votre motocycle, vous devez vous rappeler que ce véhicule peut:",
      "opts": [
        {
          "t": "Décélérer graduellement",
          "ok": false
        },
        {
          "t": "Allumer les feux de détresse",
          "ok": false
        },
        {
          "t": "S’écarter soudain vers la gauche",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 98,
    "cat": "Law",
    "ar": {
      "q": "عندما تقود دراجتك النارية بشكل مستقيم عليك الانتباه أن المركبة القادمة من الاتجاه المعاكس قد:",
      "opts": [
        {
          "t": "تتوقف في مسارها فجأة",
          "ok": false
        },
        {
          "t": "تنعطف بعيدا عن مسارك",
          "ok": false
        },
        {
          "t": "تنعطف في مسارك فجأة",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "While driving your motorcycle in a straight direction, you should always remember that an oncoming vehicle may:",
      "opts": [
        {
          "t": "Swerve suddenly into your path",
          "ok": true
        },
        {
          "t": "Stop suddenly on its path",
          "ok": false
        },
        {
          "t": "Swerve suddenly away from your path",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Quand vous vous dirigez tout droit dans votre motocycle, vous devez vous rappeler que le véhicule d’en face pourrait:",
      "opts": [
        {
          "t": "Virer soudainement vers vous",
          "ok": true
        },
        {
          "t": "S’arrêter soudainement sur son chemin",
          "ok": false
        },
        {
          "t": "S’écarter soudain de vous",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 99,
    "cat": "Law",
    "ar": {
      "q": "عندما تقود دراجتك النارية بشكل متعرج بين المركبات، فإن ذلك:",
      "opts": [
        {
          "t": "يزيد من احتمال تورطك بحادث",
          "ok": true
        },
        {
          "t": "يقلل من احتمال تورطك بحادث",
          "ok": false
        },
        {
          "t": "يساهم في تخفيف …",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "If you have the habit of passing vehicles with your motorcycle in a zigzag manner, this means:",
      "opts": [
        {
          "t": "You are a world champion",
          "ok": false
        },
        {
          "t": "Your chances of being involved in an accident are much higher",
          "ok": true
        },
        {
          "t": "Your chances of being involved in an accident are much lower",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Conduire le motocycle en zigzag entre les véhicules,",
      "opts": [
        {
          "t": "Vous transforme en champion mondial",
          "ok": false
        },
        {
          "t": "augmente la probabilité d’avoir un accident de route",
          "ok": true
        },
        {
          "t": "diminue la probabilité d’avoir un accident de rout",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 100,
    "cat": "Safety",
    "ar": {
      "q": "عندما تقود دراجتك النارية ذات عادم (اشبمان) مفرغ عمداً ويصدر صوتا مرتفعاً جداً فإن ذلك:",
      "opts": [
        {
          "t": "يشهد بأنك ذات أفكار خلاقة",
          "ok": false
        },
        {
          "t": "يعتبر مخالفة قانونية صريحة",
          "ok": true
        },
        {
          "t": "مسموح قانوناً",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "When you drive your motorcycle with an intentionally emptied exhaust system producing a very loud noisy sound, it:",
      "opts": [
        {
          "t": "Is legal",
          "ok": false
        },
        {
          "t": "Makes people respect your creative ideas",
          "ok": false
        },
        {
          "t": "Is considered a clear traffic violation",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Quand vous conduisez votre motocycle dont l’échappement est vidé délibérément pour produire un bruit strident, ceci:",
      "opts": [
        {
          "t": "Est légal",
          "ok": false
        },
        {
          "t": "Montre que vous avez des idées innovantes",
          "ok": false
        },
        {
          "t": "Est considéré comme une infraction au code de la route",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 101,
    "cat": "Law",
    "ar": {
      "q": "ما هي الفوائد البيئية للقيادة الصديقة للبيئة؟ (اختر كافة الاحتمالات التي تنطبق)",
      "opts": [
        {
          "t": "تخفيض انبعاث ملوثات الهواء المضرة",
          "ok": true
        },
        {
          "t": "زيادة انبعاثات الغازات الدفيئة خصوصاً ثاني أكسيد الكربون",
          "ok": false
        },
        {
          "t": "الحد من ازدحام السير",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "What are the environmental benefits of eco-friendly driving? (select all that apply)",
      "opts": [
        {
          "t": "Reduction in local air pollutant levels",
          "ok": true
        },
        {
          "t": "Increase of greenhouse gas emissions (CO2)",
          "ok": false
        },
        {
          "t": "Reduction in road traffic",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Quels sont les avantages environnementaux de l’éco- conduite? (sélectionnez toutes les réponses correctes)",
      "opts": [
        {
          "t": "Diminution des émissions de gaz à effet de serre (CO2)",
          "ok": true
        },
        {
          "t": "Augmentation des émissions de gaz à effet de serre (CO2)",
          "ok": false
        },
        {
          "t": "Réduction de l’embouteillage",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 102,
    "cat": "Law",
    "ar": {
      "q": "ما هي الوفورات التي تنتج عن القيادة الصديقة للبيئة؟ (اختر كافة الاحتمالات التي تنطبق)",
      "opts": [
        {
          "t": "وفورات حتى %50 في الوقود والمال",
          "ok": false
        },
        {
          "t": "وفورات في مصاريف التأمين",
          "ok": false
        },
        {
          "t": "وفورات في مصاريف صيانة المركبات",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "What are the savings benefits of eco-driving? (select all that apply)",
      "opts": [
        {
          "t": "Lower vehicle maintenance costs",
          "ok": true
        },
        {
          "t": "Savings up to 50% in fuel and money",
          "ok": false
        },
        {
          "t": "Lower insurance cost",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Quels sont les avantages financiers de l’éco-conduite? (sélectionnez toutes les réponses correctes)",
      "opts": [
        {
          "t": "Réduction des coûts d’entretien des véhicules",
          "ok": true
        },
        {
          "t": "Réduction jusqu’à 50% du coût de carburant et de la dépense d’argent",
          "ok": false
        },
        {
          "t": "Réduction du coût de l’assurance",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 103,
    "cat": "Law",
    "ar": {
      "q": "كيف تحافظ القيادة الصديقة للبيئة على سلامة السائق؟",
      "opts": [
        {
          "t": "كل ما ورد أعلاه",
          "ok": true
        },
        {
          "t": "تحافظ على سلامة الطرق",
          "ok": false
        },
        {
          "t": "تعزز مهارات القيادة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "How does eco-friendly driving maintain the safety of the driver?",
      "opts": [
        {
          "t": "Improves road safety",
          "ok": false
        },
        {
          "t": "Improves driving skills",
          "ok": false
        },
        {
          "t": "All of the above",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Quels sont les avantages de l’éco-conduite en termes de sécurité?",
      "opts": [
        {
          "t": "Amélioration de la sécurité routière",
          "ok": false
        },
        {
          "t": "Amélioration des compétences de conduite",
          "ok": false
        },
        {
          "t": "Tout ce qui précède",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 104,
    "cat": "Law",
    "ar": {
      "q": "كيف تساهم القيادة الصديقة للبيئة في المسؤولية الاجتماعية؟",
      "opts": [
        {
          "t": "تخفف التوتر أثناء القيادة",
          "ok": false
        },
        {
          "t": "تؤمن راحة أكبر للسائق والركاب",
          "ok": false
        },
        {
          "t": "كل ما ورد أعلاه",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "What are the social responsibility benefits of eco-driving?",
      "opts": [
        {
          "t": "Avoids stress while driving",
          "ok": false
        },
        {
          "t": "Increases comfort for drivers and passengers",
          "ok": false
        },
        {
          "t": "All of the above",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Quels sont les avantages sociaux de l’éco-conduite?",
      "opts": [
        {
          "t": "Éviter le stress pendant la conduite",
          "ok": false
        },
        {
          "t": "L’augmentation du confort des conducteurs et des passagers",
          "ok": false
        },
        {
          "t": "Tout ce qui précède",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 105,
    "cat": "Law",
    "ar": {
      "q": "ما هي الأداة التي تستخدمها لمراقبة السرعة على الطريق السريع؟",
      "opts": [
        {
          "t": "مثبت السرعة",
          "ok": true
        },
        {
          "t": "الإقلاع والتوقف بانتظام",
          "ok": false
        },
        {
          "t": "الضغط المفاجئ على الفرامل",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "What instrument should be used to monitor your speed on high- ways?",
      "opts": [
        {
          "t": "Cruise control",
          "ok": true
        },
        {
          "t": "Braking and accelerating constantly",
          "ok": false
        },
        {
          "t": "Sudden braking",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Quel outil devez-vous utiliser pour contrôler votre vitesse sur les autoroutes?",
      "opts": [
        {
          "t": "Le régulateur de vitesse",
          "ok": true
        },
        {
          "t": "Freiner et accélérer à un rythme régulier",
          "ok": false
        },
        {
          "t": "Le freinage brusque",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 106,
    "cat": "Law",
    "ar": {
      "q": "ما هي السرعة الأمثل للقيادة الصديقة للبيئة",
      "opts": [
        {
          "t": "بين 80 كلم/ساعة و100 كلم/ساعة",
          "ok": false
        },
        {
          "t": "بين 50 كلم/ساعة و80 كلم/ساعة",
          "ok": true
        },
        {
          "t": "بين 40 كلم/ساعة و50 كلم/ساعة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "What is the optimal speed range for eco-friendly driving?",
      "opts": [
        {
          "t": "80 km/h – 100 km/h",
          "ok": false
        },
        {
          "t": "50 km/h - 80 km/h",
          "ok": true
        },
        {
          "t": "40 km/h – 50 km/h",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Quelle est la vitesse optimale pour l’éco-conduite?",
      "opts": [
        {
          "t": "80 km/h - 100 km/h",
          "ok": false
        },
        {
          "t": "50 km/h - 80 km/h",
          "ok": true
        },
        {
          "t": "40 km/h - 50 km/h",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 107,
    "cat": "Law",
    "ar": {
      "q": "ما هو الحد الأقصى لمستوى دورات المحرك في الدقيقة الذي لا يجب تجاوزه؟",
      "opts": [
        {
          "t": "3000 دورة في الدقيقة",
          "ok": false
        },
        {
          "t": "4000 دورة في الدقيقة",
          "ok": false
        },
        {
          "t": "2000 دورة في الدقيقة",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "What is the maximum RPM level that should not be exceeded?",
      "opts": [
        {
          "t": "2000 RPM",
          "ok": true
        },
        {
          "t": "3000 RPM",
          "ok": false
        },
        {
          "t": "4000 RPM",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Quel est le nombre maximal de tours par minute du moteur que vous ne devez pas dépasser en conduisant?",
      "opts": [
        {
          "t": "2000 tr/min",
          "ok": true
        },
        {
          "t": "3000 tr/min",
          "ok": false
        },
        {
          "t": "4000 tr/min",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 108,
    "cat": "Law",
    "ar": {
      "q": "ما هي نتيجة تجاوز دورات المحرك معدل 2000 دورة في الدقيقة?",
      "opts": [
        {
          "t": "ارتفاع في استهلاك الوقود",
          "ok": true
        },
        {
          "t": "انخفاض في استهلاك الوقود",
          "ok": false
        },
        {
          "t": "ارتفاع في درجة حرارة المحرك",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "What is the result of exceeding 2000 RPM?",
      "opts": [
        {
          "t": "It increases the temperature of the engine",
          "ok": false
        },
        {
          "t": "It consumes less fuel",
          "ok": false
        },
        {
          "t": "It consumes more fuel",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Que se passe -t- il si vous dépassez 2000 tr/min en conduisant?",
      "opts": [
        {
          "t": "La température du moteur augmente",
          "ok": false
        },
        {
          "t": "La consommation de carburant diminue",
          "ok": false
        },
        {
          "t": "La consommation de carburant augmente",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 109,
    "cat": "Law",
    "ar": {
      "q": "الإقلاع بسرعة والضغط المفاجئ على الفرامل يؤدي إلى:",
      "opts": [
        {
          "t": "هدر الوقود",
          "ok": false
        },
        {
          "t": "اهتراء سريع للفرامل والإطارات",
          "ok": false
        },
        {
          "t": "كل ما ورد أعلاه",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "What is the result of fast starts and hard braking?",
      "opts": [
        {
          "t": "Wastes fuel",
          "ok": false
        },
        {
          "t": "Wears out tires and brakes more quickly",
          "ok": false
        },
        {
          "t": "All of the above",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Quel est le résultat des démarrages rapides et des freinages brusques?",
      "opts": [
        {
          "t": "Perte de carburant",
          "ok": false
        },
        {
          "t": "Détérioration plus rapide des pneus et des freins",
          "ok": false
        },
        {
          "t": "Tout ce qui précède",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 110,
    "cat": "Law",
    "ar": {
      "q": "ما هي نسبة الانخفاض في استهلاك الوقود عند تغيير فلاتر الزيت والنفط بشكل منتظم؟",
      "opts": [
        {
          "t": "2 إلى 3 %",
          "ok": false
        },
        {
          "t": "1 إلى 2 %",
          "ok": true
        },
        {
          "t": "1 إلى 3 %",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "By how much is fuel consumption reduced when you change the oil and oil filterd regularly?",
      "opts": [
        {
          "t": "1% to 2%",
          "ok": true
        },
        {
          "t": "1% to 3%",
          "ok": false
        },
        {
          "t": "2% to 3%",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "De combien la consommation de carburant est- elle réduite lorsque vous changez l’huile et les filtres régulièrement?",
      "opts": [
        {
          "t": "1% à 2%",
          "ok": true
        },
        {
          "t": "1% à 3%",
          "ok": false
        },
        {
          "t": "2% à 3%",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 111,
    "cat": "Law",
    "ar": {
      "q": "ما هو زيت المحرك الأفضل للبيئة؟",
      "opts": [
        {
          "t": "الزيت الذي يحافظ على الطاقة ذو مصدر نباتي",
          "ok": false
        },
        {
          "t": "الزيت الذي يحافظ على الطاقة لاحتوائه على إضافات تخفف الاحتكاك ضمن المحرك",
          "ok": true
        },
        {
          "t": "الزيت الذي يحافظ على الطاقة لاحتوائه على إضافات تحافظ على المحرك نظيفاً",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Which type of oil is best for the environment?",
      "opts": [
        {
          "t": "Energy-conserving oil which has additives that reduce friction",
          "ok": true
        },
        {
          "t": "Energy-conserving oil which has additives that increase friction",
          "ok": false
        },
        {
          "t": "Energy-conserving oil which has additives that eliminate friction",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Quel type d’huile est optimal pour l’environnement?",
      "opts": [
        {
          "t": "L’huile qui conserve l’énergie et qui contient des additifs qui réduisent la friction",
          "ok": true
        },
        {
          "t": "L’huile qui conserve l’énergie et qui contient des additifs qui ne salissent pas le moteur",
          "ok": false
        },
        {
          "t": "L’huile végétale qui conserve l’énergie",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 112,
    "cat": "Law",
    "ar": {
      "q": "كيف يمكن إطالة مدة استخدام الإطارات؟",
      "opts": [
        {
          "t": "تغيير الإطارات سنويا",
          "ok": false
        },
        {
          "t": "فحص ضغط الإطارات مرة في الشهر على الأقل للحفاظ على مقاومة دحرجة منخفضة",
          "ok": true
        },
        {
          "t": "فحص ضغط الإطارات مرة في السنة على الأقل للحفاظ على مقاومة دحرجة منخفضة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "How do you ensure long-lasting tyres?",
      "opts": [
        {
          "t": "Change the tires each year",
          "ok": false
        },
        {
          "t": "Check tire pressure at least once a month to preserve a low rolling resistance",
          "ok": true
        },
        {
          "t": "Check tire pressure at least once a year to preserve a low rolling resistance",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Comment pouvez-vous contribuer à la durabilité des pneus?",
      "opts": [
        {
          "t": "Changer les pneus chaque année",
          "ok": false
        },
        {
          "t": "Examiner la pression des pneus au moins une fois par mois pour conserver une faible résistance au roulement",
          "ok": true
        },
        {
          "t": "Examiner la pression des pneus au moins une fois par an pour conserver une faible résistance au roulement",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 113,
    "cat": "Law",
    "ar": {
      "q": "ما هي الفائدة من تنظيف واستبدال فلتر الهواء بشكل دوري؟",
      "opts": [
        {
          "t": "كل ما سبق",
          "ok": true
        },
        {
          "t": "الحد من تلوث الهواء",
          "ok": false
        },
        {
          "t": "تحسين أداء المحرك بنسبة 6-11٪",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "What is the benefit of cleaning your air filters regularly?",
      "opts": [
        {
          "t": "Improved engine performance by 6 to 11%",
          "ok": false
        },
        {
          "t": "Reduce air pollution",
          "ok": false
        },
        {
          "t": "All of the above",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Quel est l’avantage de nettoyer vos filtres à air régulièrement?",
      "opts": [
        {
          "t": "L’amélioration de la performance du moteur de 6 à 11%",
          "ok": false
        },
        {
          "t": "La réduction de la pollution de l’air",
          "ok": false
        },
        {
          "t": "Tout ce qui précède",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 114,
    "cat": "Law",
    "ar": {
      "q": "ماذا يجب أن تفعل عندما تتوقف السيارة عن التحرك لأكثر من دقيقة؟",
      "opts": [
        {
          "t": "وضع ناقل السرعة (فيتيس) على ال (N)",
          "ok": false
        },
        {
          "t": "لا شيء",
          "ok": false
        },
        {
          "t": "إطفاء المحرك",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "What should you do when your car stops moving for more than a minute?",
      "opts": [
        {
          "t": "Turn it off",
          "ok": true
        },
        {
          "t": "Put it on neutral",
          "ok": false
        },
        {
          "t": "Do nothing",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Que devez-vous faire lorsque la voiture s’arrête pendant plus d’une minute?",
      "opts": [
        {
          "t": "L’éteindre",
          "ok": true
        },
        {
          "t": "La mettre au point mort",
          "ok": false
        },
        {
          "t": "Ne rien faire",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 115,
    "cat": "Law",
    "ar": {
      "q": "كيف يمكن تحسين أداء المحرك وتقليل مستوى الانبعاثات الضارة؟",
      "opts": [
        {
          "t": "تغيير مياه المحرك بانتظام",
          "ok": false
        },
        {
          "t": "استخدام وقود نظيف يتوافق مع المعايير الدولية",
          "ok": true
        },
        {
          "t": "تبديل المحرك دوريا",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "How do you enhance the performance of your engine and reduce emission levels?",
      "opts": [
        {
          "t": "Buy a new engine",
          "ok": false
        },
        {
          "t": "Change the engine’s water regularly",
          "ok": false
        },
        {
          "t": "Use clean fuel that complies with international standards",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Comment améliorer la performance de votre moteur et réduire le niveau démissions?",
      "opts": [
        {
          "t": "Acheter un nouveau moteur",
          "ok": false
        },
        {
          "t": "Changer l’eau du moteur régulièrement",
          "ok": false
        },
        {
          "t": "Utiliser du carburant propre et conforme aux normes internationales",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 116,
    "cat": "Law",
    "ar": {
      "q": "ماذا يجب أن تفعله بعد ملء خزان السيارة بالوقود؟",
      "opts": [
        {
          "t": "التأكد من أن غطاء خزان الوقود مغلق بإحكام",
          "ok": true
        },
        {
          "t": "التأكد من أن غطاء خزان الوقود مفتوح وسليم من أي عيوب",
          "ok": false
        },
        {
          "t": "التأكد من أن درجة حرارة المحرك مستقرة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "What should you always check after filling your fuel tank?",
      "opts": [
        {
          "t": "Car temperature is stable",
          "ok": false
        },
        {
          "t": "Fuel tank cap is securely closed",
          "ok": true
        },
        {
          "t": "Fuel tank cap is open",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Que devez-vous toujours vérifier après le remplissage de votre réservoir de carburant?",
      "opts": [
        {
          "t": "La température du véhicule est stable",
          "ok": false
        },
        {
          "t": "Le bouchon du réservoir de carburant est bien fermé",
          "ok": true
        },
        {
          "t": "Le bouchon du réservoir de carburant est ouvert",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 117,
    "cat": "Law",
    "ar": {
      "q": "ما هي فائدة وقوف السيارة في الظل؟",
      "opts": [
        {
          "t": "تخفيف الضغط على مكيفات الهواء عند الإقلاع",
          "ok": false
        },
        {
          "t": "خفض استهلاك الوقود",
          "ok": false
        },
        {
          "t": "كل ما ورد أعلاه",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "Why is it preferable to park in the shade?",
      "opts": [
        {
          "t": "Reduces the pressure on the air conditioner",
          "ok": false
        },
        {
          "t": "Decreases fuel consumption",
          "ok": false
        },
        {
          "t": "All of the above",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Pourquoi est-il préférable de se garer à l’ombre?",
      "opts": [
        {
          "t": "Réduction de la puissance du climatiseur au démarrage",
          "ok": false
        },
        {
          "t": "Diminution de la consommation de carburant",
          "ok": false
        },
        {
          "t": "Tout ce qui précède",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 118,
    "cat": "Law",
    "ar": {
      "q": "ما هي نسبة زيادة استهلاك الوقود عند الاستعمال الدائم للمكيف؟",
      "opts": [
        {
          "t": "0.3",
          "ok": false
        },
        {
          "t": "0.1",
          "ok": true
        },
        {
          "t": "0.2",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "By how much does the frequent use of air conditioning increase fuel consumption?",
      "opts": [
        {
          "t": "0.2",
          "ok": false
        },
        {
          "t": "0.3",
          "ok": false
        },
        {
          "t": "0.1",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "De combien l’usage fréquent de la climatisation augmente la consommation de carburant?",
      "opts": [
        {
          "t": "0.2",
          "ok": false
        },
        {
          "t": "0.3",
          "ok": false
        },
        {
          "t": "0.1",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 119,
    "cat": "Law",
    "ar": {
      "q": "أي مما يلي يقلل من استهلاك الوقود؟ (اختر كافة الاحتمالات التي تنطبق)",
      "opts": [
        {
          "t": "القيادة بسرعة متفاوتة وعشوائية",
          "ok": false
        },
        {
          "t": "تخفيف حمولة السيارة",
          "ok": true
        },
        {
          "t": "القيادة في وقت الذروة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Which of the following reduces fuel consumption? (select all that applies)",
      "opts": [
        {
          "t": "Traveling Light",
          "ok": true
        },
        {
          "t": "Driving at random speed",
          "ok": false
        },
        {
          "t": "Driving during peak times",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Lequel des éléments suivants réduit la consommation de carburant? (sélectionnez toutes les réponses correctes)",
      "opts": [
        {
          "t": "Voyager léger",
          "ok": true
        },
        {
          "t": "Conduire rapidement",
          "ok": false
        },
        {
          "t": "Conduire durant les heures de pointe",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 120,
    "cat": "Law",
    "ar": {
      "q": "ما هي القيادة الصديقة للبيئة؟",
      "opts": [
        {
          "t": "القيادة الاقتصادية والصديقة للبيئة من خلال اتباع طرق قيادة سهلة، ذكية، ومسؤولة تساهم في خفض استهلاك الوقود وتحد من تلوث الهواء الناجم عن النقل البري",
          "ok": true
        },
        {
          "t": "استخدام الوقود بكفاءة في قيادة المركبات من خلال اتباع طرق سهلة، ذكية، ومسؤولة تساهم في رفع مستوى الأمان خلال أقسام الطرق الصعبة",
          "ok": false
        },
        {
          "t": "استخدام الإضاءة بكفاءة في قيادة المركبات من خلال اتباع طرق سهلة، ذكية في استهلاك المياه",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "What is eco-friendly driving?",
      "opts": [
        {
          "t": "Eco-Friendly Driving is the efficient use of fuel in road transportation through easy, smart, and socially responsible driving practices that help cut fuel consumption and reduce air pollution from land transportation.",
          "ok": true
        },
        {
          "t": "Eco-Friendly Driving is the efficient use of fuel in road transportation through easy, smart, and socially responsible driving practices that help increase fuel consumption and air pollution from land transportation.",
          "ok": false
        },
        {
          "t": "Eco-Friendly Driving is the efficient use of lighting in driving through a simple method and smart water consumption",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Qu’est-ce que l’éco-conduite?",
      "opts": [
        {
          "t": "L’éco-conduite est l’utilisation efficace du carburant dans le transport routier grâce à des pratiques de conduite facile, intelligente et responsable qui aident à réduire la consommation de carburant et la pollution de l’air",
          "ok": true
        },
        {
          "t": "L’éco-conduite est l’utilisation efficace du carburant dans le transport routier grâce à des pratiques de conduite facile, intelligente et responsable qui aident à augmenter la sécurité des routes difficiles",
          "ok": false
        },
        {
          "t": "L’éco-conduite est l’utilisation efficace de l’éclairage dans la conduite grâce à une méthode simple et intelligente de la consommation d’eau",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 121,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "انتبه طريق منزلق",
          "ok": false
        },
        {
          "t": "انتبه مطبات",
          "ok": false
        },
        {
          "t": "انتبه انخفاضات",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Caution, slippery road ahead",
          "ok": false
        },
        {
          "t": "Caution, speed bumps ahead",
          "ok": false
        },
        {
          "t": "Caution, uneven road ahead",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Attention, route glissante",
          "ok": false
        },
        {
          "t": "Attention, casse-vitesse",
          "ok": false
        },
        {
          "t": "Attention, abaissement de la route",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 122,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "اتجاه مستديرة",
          "ok": false
        },
        {
          "t": "انتبه منعطف يسار",
          "ok": false
        },
        {
          "t": "انتبه منعطف يمين",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Roundabout ahead",
          "ok": false
        },
        {
          "t": "Caution, left bend ahead",
          "ok": false
        },
        {
          "t": "Caution, right bend ahead",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Rond point",
          "ok": false
        },
        {
          "t": "Virage à gauche",
          "ok": false
        },
        {
          "t": "Attention, virage à droite",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 123,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "اتجاه اختياري إلى اليسار",
          "ok": false
        },
        {
          "t": "انتبه منعطف يسار",
          "ok": true
        },
        {
          "t": "انتبه منعطف يمين",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Caution, right bend ahead",
          "ok": false
        },
        {
          "t": "Vehicles can go left",
          "ok": false
        },
        {
          "t": "Caution, left bend ahead",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Attention,virage à droite",
          "ok": false
        },
        {
          "t": "Le véhicule peut tourner à gauche",
          "ok": false
        },
        {
          "t": "Attention, virage à gauche",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 124,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "انتبه منطقة سير على خطين",
          "ok": false
        },
        {
          "t": "انتبه منعطفان أولهما يسار",
          "ok": false
        },
        {
          "t": "انتبه منعطفان أولهما يمين",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Caution, double bend ahead, first one to the right",
          "ok": true
        },
        {
          "t": "Caution, double lane road",
          "ok": false
        },
        {
          "t": "Caution, double bend ahead, first one to the left",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Attention, succession de virages commençant à droite",
          "ok": true
        },
        {
          "t": "Attention, route à deux voies",
          "ok": false
        },
        {
          "t": "Attention, succession de virages commençant à gauche",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 125,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "انتبه منطقة سير على خطين",
          "ok": false
        },
        {
          "t": "انتبه منعطفان أولهما يسار",
          "ok": true
        },
        {
          "t": "انتبه منعطفان أولهما يمين",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Caution, double lane road",
          "ok": false
        },
        {
          "t": "Caution, double bend ahead, first one to the left",
          "ok": true
        },
        {
          "t": "Caution, double bend ahead, first one to the right",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Attention, route à deux voies",
          "ok": false
        },
        {
          "t": "Attention, succession de virages commençant à gauche",
          "ok": true
        },
        {
          "t": "Attention, succession de virages commençant à droite",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 126,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "انتبه طريق منزلق",
          "ok": true
        },
        {
          "t": "انتبه طريق ضيق",
          "ok": false
        },
        {
          "t": "انتبه منحدر خطر",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Caution, narrow road ahead",
          "ok": false
        },
        {
          "t": "Caution, dangerous slope",
          "ok": false
        },
        {
          "t": "Caution, slippery road ahead",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Attention, route étroite",
          "ok": false
        },
        {
          "t": "Attention, descente dangereuse",
          "ok": false
        },
        {
          "t": "Attention, route glissante",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 127,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "انتبه أولاد أو مدرسة",
          "ok": true
        },
        {
          "t": "ممر غير مؤمن",
          "ok": false
        },
        {
          "t": "ممنوع المرور",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Unsecured crossing",
          "ok": false
        },
        {
          "t": "No entry",
          "ok": false
        },
        {
          "t": "Caution, students or school",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Passage non sécurisé",
          "ok": false
        },
        {
          "t": "Sens interdit",
          "ok": false
        },
        {
          "t": "Attention, élèves ou école",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 128,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "حيوانات متشردة",
          "ok": false
        },
        {
          "t": "ممنوع للحيوانات",
          "ok": false
        },
        {
          "t": "انتبه حيوانات",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Caution, animals",
          "ok": true
        },
        {
          "t": "Stray animals",
          "ok": false
        },
        {
          "t": "Animals not allowed",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Attention, animaux sur la route",
          "ok": true
        },
        {
          "t": "Animaux errants",
          "ok": false
        },
        {
          "t": "Interdit aux animaux",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 129,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "انتبه تقاطع مع طرقات بدون أفضلية",
          "ok": false
        },
        {
          "t": "انتبه منطقة سير على خطين",
          "ok": true
        },
        {
          "t": "منطقة سير على اليمين",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Caution, double lane road",
          "ok": true
        },
        {
          "t": "Caution, intersection without right of way",
          "ok": false
        },
        {
          "t": "Travel on the right side of the road",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Attention, route à deux voies",
          "ok": true
        },
        {
          "t": "Attention, intersection sans priorité",
          "ok": false
        },
        {
          "t": "Circuler à droite",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 130,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "ممنوع الالتفاف",
          "ok": false
        },
        {
          "t": "انتبه مستديرة",
          "ok": true
        },
        {
          "t": "انتبه أخطار متنوعة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Caution, various dangers",
          "ok": false
        },
        {
          "t": "You cannot turn",
          "ok": false
        },
        {
          "t": "Caution, roundabout ahead",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Attention, dangers divers",
          "ok": false
        },
        {
          "t": "Virage interdit",
          "ok": false
        },
        {
          "t": "Attention, rond point",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 131,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "انتبه تقاطع مع طرقات بدون أفضلية",
          "ok": false
        },
        {
          "t": "انتبه أفضلية المرور للسيارات المتجهة من الجهة المقابلة",
          "ok": false
        },
        {
          "t": "انتبه تقاطع",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Caution, intersection with no right of way",
          "ok": false
        },
        {
          "t": "Caution, vehicles coming from the opposite direction have the right of way",
          "ok": false
        },
        {
          "t": "Caution, intersection ahead",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Attention, intersection sans priorité",
          "ok": false
        },
        {
          "t": "Attention, priorité aux véhicules venant en face",
          "ok": false
        },
        {
          "t": "Attention, intersection",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 132,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "التقاء مع طريق سريع",
          "ok": false
        },
        {
          "t": "انتبه تقاطع مع طرقات بدون أفضلية",
          "ok": false
        },
        {
          "t": "انتبه أفضلية المرور للسيارات المتجهة من الجهة المقابلة",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Merging with a freeway",
          "ok": false
        },
        {
          "t": "Caution, intersection with no right of way",
          "ok": false
        },
        {
          "t": "Caution, vehicles coming from the opposite direction have the right of way",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Route menant à l’autoroute",
          "ok": false
        },
        {
          "t": "Attention, intersection sans priorité",
          "ok": false
        },
        {
          "t": "Attention, priorité aux véhicules venant en face",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 133,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "انتبه تقاطع على اليمين",
          "ok": false
        },
        {
          "t": "انتبه تقاطع مع طرقات بدون أفضلية",
          "ok": true
        },
        {
          "t": "انتبه أفضلية المرور للسيارات المتجهة من الجهة المقابلة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Caution, intersection on the right",
          "ok": false
        },
        {
          "t": "Caution, intersection with no right of way",
          "ok": true
        },
        {
          "t": "Caution, vehicles coming from the opposite direction have the right of way",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Attention, intersection à droite",
          "ok": false
        },
        {
          "t": "Attention, intersection sans priorité",
          "ok": true
        },
        {
          "t": "Attention, priorité aux véhicules venant en face",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 134,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "طريق أفضلية",
          "ok": true
        },
        {
          "t": "موقف لحظة",
          "ok": false
        },
        {
          "t": "نهاية تحديد السرعة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "One-minute parking",
          "ok": false
        },
        {
          "t": "End of speed limit",
          "ok": false
        },
        {
          "t": "Road with priority right of way",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Stationnement à durée limitée",
          "ok": false
        },
        {
          "t": "Fin de la limite de vitesse",
          "ok": false
        },
        {
          "t": "Route prioritaire",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 135,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "انتبه ممر للمشاة",
          "ok": true
        },
        {
          "t": "ممر غير مخصص للمشاة",
          "ok": false
        },
        {
          "t": "ممنوع مرور المشاة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Not reserved for pedestrians",
          "ok": false
        },
        {
          "t": "No entry for pedestrians",
          "ok": false
        },
        {
          "t": "Caution, pedestrian crossing",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "N’est pas réservé aux piétons",
          "ok": false
        },
        {
          "t": "Interdit aux piétons",
          "ok": false
        },
        {
          "t": "Attention, passage piéton",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 136,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "ممر لعربات اليد",
          "ok": false
        },
        {
          "t": "ممنوع مرور الدراجات",
          "ok": false
        },
        {
          "t": "انتبه ممر للدراجات",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Caution, cycles crossing",
          "ok": true
        },
        {
          "t": "Trolley crossing",
          "ok": false
        },
        {
          "t": "No entry for bikes",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Attention, passage cyclistes",
          "ok": true
        },
        {
          "t": "Passage pour poussettes",
          "ok": false
        },
        {
          "t": "Interdit aux deux roues",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 137,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "انتبه طريق واسع",
          "ok": false
        },
        {
          "t": "انتبه طريق ضيق على اليسار",
          "ok": false
        },
        {
          "t": "انتبه طريق ضيق",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Caution, narrow road ahead",
          "ok": true
        },
        {
          "t": "Caution, wide road",
          "ok": false
        },
        {
          "t": "Caution, narrow road on the left",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Attention, route étroite",
          "ok": true
        },
        {
          "t": "Attention, route large",
          "ok": false
        },
        {
          "t": "Attention, route étroite à gauche",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 138,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "أفضلية مرور لليمين",
          "ok": false
        },
        {
          "t": "طريق ضيق على اليمين",
          "ok": false
        },
        {
          "t": "انتبه طريق ضيق على اليسار",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Priority to the right",
          "ok": false
        },
        {
          "t": "Narrow road on the right",
          "ok": false
        },
        {
          "t": "Caution, narrow road on the left",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Priorité à droite",
          "ok": false
        },
        {
          "t": "Route étroite à droite",
          "ok": false
        },
        {
          "t": "Attention, route étroite à gauche",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 139,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "نهاية الأفضلية",
          "ok": false
        },
        {
          "t": "انتبه طريق ضيق على اليمين",
          "ok": true
        },
        {
          "t": "انتبه أفضلية المرور للسيارات المتجهة من الجهة المقابلة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Caution, vehicles coming from the opposite direction have the right of way",
          "ok": false
        },
        {
          "t": "Caution, narrow road on the right",
          "ok": true
        },
        {
          "t": "End of priority",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Attention, priorité aux véhicules venant en face",
          "ok": false
        },
        {
          "t": "Attention, route étroite à droite",
          "ok": true
        },
        {
          "t": "Fin de priorité",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 140,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "منطقة جبلية",
          "ok": false
        },
        {
          "t": "انتبه طريق ضيق",
          "ok": false
        },
        {
          "t": "انتبه احتمال سقوط أو وجود صخور",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Caution, falling or fallen rocks ahead",
          "ok": true
        },
        {
          "t": "Caution, narrow road ahead",
          "ok": false
        },
        {
          "t": "Mountainous area",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Attention, roches ou de chute de roches sur la route",
          "ok": true
        },
        {
          "t": "Attention, route étroite",
          "ok": false
        },
        {
          "t": "Région montagnarde",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 141,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "ممنوع الدخول لعموم السيارات",
          "ok": false
        },
        {
          "t": "انتبه إشارات كهربائية",
          "ok": true
        },
        {
          "t": "انتبه مستديرة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "No entry to all types of motor vehicles",
          "ok": false
        },
        {
          "t": "Caution, electrical signs",
          "ok": true
        },
        {
          "t": "Caution, roundabout ahead",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Sens interdit aux véhicules de tous genres",
          "ok": false
        },
        {
          "t": "Attention, feu de circulation",
          "ok": true
        },
        {
          "t": "Attention, rond point",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 142,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "انتبه مخاطر متنوعة",
          "ok": true
        },
        {
          "t": "ممنوع المرور",
          "ok": false
        },
        {
          "t": "انتبه أفسح الطريق - طريق أفضلية أمامك",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "No entry",
          "ok": false
        },
        {
          "t": "Give way - priority road ahead",
          "ok": false
        },
        {
          "t": "Caution, various dangers",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Sens interdit",
          "ok": false
        },
        {
          "t": "Céder le passage, route prioritaire",
          "ok": false
        },
        {
          "t": "Attention, dangers divers",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 143,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "انتبه مخاطر متنوعة",
          "ok": false
        },
        {
          "t": "ممنوع المرور",
          "ok": false
        },
        {
          "t": "انتبه أفسح الطريق - طريق أفضلية أمامك",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "No entry",
          "ok": false
        },
        {
          "t": "Give way - priority road ahead",
          "ok": true
        },
        {
          "t": "Caution, various dangers",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Sens interdit",
          "ok": false
        },
        {
          "t": "Céder le passage, route prioritaire",
          "ok": true
        },
        {
          "t": "Attention, dangers divers",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 144,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "ممنوع المرور",
          "ok": false
        },
        {
          "t": "نهاية الأفضلية",
          "ok": true
        },
        {
          "t": "انتبه أفضلية المرور للسيارات المتجهة من الجهة المقابلة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Caution, vehicles coming from the opposite direction have the right of way",
          "ok": false
        },
        {
          "t": "No entry",
          "ok": false
        },
        {
          "t": "End of priority",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Attention, priorité aux véhicules venant en face",
          "ok": false
        },
        {
          "t": "Sens interdit",
          "ok": false
        },
        {
          "t": "Fin de priorité",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 145,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "نهاية الأفضلية",
          "ok": false
        },
        {
          "t": "انتبه أفضلية المرور للسيارات المتجهة من الجهة المقابلة",
          "ok": true
        },
        {
          "t": "ممنوع التجاوز لجميع المركبات",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Caution, vehicles coming from the opposite direction have the right of way",
          "ok": true
        },
        {
          "t": "No overtaking for all kinds of vehicles",
          "ok": false
        },
        {
          "t": "End of priority",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Attention, priorité aux véhicules venant en face",
          "ok": true
        },
        {
          "t": "Dépassement interdit aux véhicules de tous genres",
          "ok": false
        },
        {
          "t": "Fin de priorité",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 146,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "طريق على خط واحد",
          "ok": false
        },
        {
          "t": "ممنوع الدخول",
          "ok": false
        },
        {
          "t": "قف",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "One lane road",
          "ok": false
        },
        {
          "t": "No entry",
          "ok": false
        },
        {
          "t": "Stop",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Route à voie unique",
          "ok": false
        },
        {
          "t": "Sens interdit",
          "ok": false
        },
        {
          "t": "Arrêtez-vous",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 147,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "طريق على خط واحد",
          "ok": false
        },
        {
          "t": "ممنوع الوقوف",
          "ok": false
        },
        {
          "t": "ممنوع الدخول لعموم السيارات",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "One Lane road",
          "ok": false
        },
        {
          "t": "No parking",
          "ok": false
        },
        {
          "t": "No entry for all motor vehicles",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Route à voie unique",
          "ok": false
        },
        {
          "t": "Stationnement interdit",
          "ok": false
        },
        {
          "t": "Sens interdit aux véhicules de tous genres",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 148,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "أخطار متنوعة",
          "ok": false
        },
        {
          "t": "ممنوع الوقوف",
          "ok": false
        },
        {
          "t": "ممنوع المرور",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Various dangers",
          "ok": false
        },
        {
          "t": "No parking",
          "ok": false
        },
        {
          "t": "No entry",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Dangers divers",
          "ok": false
        },
        {
          "t": "Stationnement interdit",
          "ok": false
        },
        {
          "t": "Sens interdit",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 149,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "ممنوع التجاوز للشاحنات",
          "ok": false
        },
        {
          "t": "ممنوع التجاوز لجميع المركبات",
          "ok": true
        },
        {
          "t": "ممنوع المرور",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "No overtaking allowed for trucks",
          "ok": false
        },
        {
          "t": "No overtaking allowed for all kinds of vehicles",
          "ok": true
        },
        {
          "t": "No entry",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Dépassement interdit aux camions",
          "ok": false
        },
        {
          "t": "Dépassement interdit aux véhicules de tous genres",
          "ok": true
        },
        {
          "t": "Sens interdit",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 150,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "انتبه أفسح الطريق - طريق أفضلية أمامك",
          "ok": false
        },
        {
          "t": "السرعة القصوى 30 كلم في الساعة",
          "ok": true
        },
        {
          "t": "السرعة الدنيا 80 كلم في الساعة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Upper speed limit: 30 km/hour",
          "ok": true
        },
        {
          "t": "Give way - priority road ahead",
          "ok": false
        },
        {
          "t": "Lower Speed limit: 80 km/hour",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Vitesse maximale: 30 km/heure",
          "ok": true
        },
        {
          "t": "Céder le passage, route prioritaire",
          "ok": false
        },
        {
          "t": "Vitesse minimale: 80 km/heure",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 151,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "ممنوع التزمير",
          "ok": true
        },
        {
          "t": "ممنوع الوقوف",
          "ok": false
        },
        {
          "t": "مسرح",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Theatre",
          "ok": false
        },
        {
          "t": "No parking",
          "ok": false
        },
        {
          "t": "You are not allowed to sound your horn",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Théatre",
          "ok": false
        },
        {
          "t": "Stationnement interdit",
          "ok": false
        },
        {
          "t": "Klaxonnement interdit",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 152,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "طريق مخصص للشاحنات",
          "ok": false
        },
        {
          "t": "مسموح التجاوز للشاحنات",
          "ok": false
        },
        {
          "t": "ممنوع التجاوز للشاحنات",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Road reserved for trucks",
          "ok": false
        },
        {
          "t": "Trucks can overtake",
          "ok": false
        },
        {
          "t": "Trucks cannot overtake",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Route réservée aux camions",
          "ok": false
        },
        {
          "t": "Dépassement permis aux camions",
          "ok": false
        },
        {
          "t": "Dépassement interdit aux camions",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 153,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "مسموح مرور عربات الحيوانات",
          "ok": false
        },
        {
          "t": "ممنوع مرور المشاة",
          "ok": false
        },
        {
          "t": "ممنوع مرور عربات الحيوانات",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Animal carts allowed",
          "ok": false
        },
        {
          "t": "No entry for pedestrians",
          "ok": false
        },
        {
          "t": "No entry for animal carts",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Passage autorisé aux véhicules transportant des animaux",
          "ok": false
        },
        {
          "t": "Passage interdit aux piétons",
          "ok": false
        },
        {
          "t": "Passage interdit aux véhicules transportant des animaux",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 154,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "ممنوع مرور السيارات",
          "ok": false
        },
        {
          "t": "انتبه طريق مخصص للمشاة",
          "ok": false
        },
        {
          "t": "ممنوع مرور المشاة",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "No entry to all types of motor vehicles",
          "ok": false
        },
        {
          "t": "Caution, Lane reserved for pedestrians",
          "ok": false
        },
        {
          "t": "No entry for pedestrians",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Passage interdit aux voitures",
          "ok": false
        },
        {
          "t": "Attention, voie résérvée aux piétons",
          "ok": false
        },
        {
          "t": "Passage interdit aux piétons",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 155,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "ممر إجباري للسيارات",
          "ok": false
        },
        {
          "t": "طريق مخصص للدراجات",
          "ok": false
        },
        {
          "t": "ممنوع المرور للدراجات",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Compulsory path for motor vehicles",
          "ok": false
        },
        {
          "t": "Lane reserved for bikes",
          "ok": false
        },
        {
          "t": "No entry for bikes",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Passage obligatoire pour les voitures",
          "ok": false
        },
        {
          "t": "Voie résérvée aux deux roues",
          "ok": false
        },
        {
          "t": "Passage interdit aux deux roues",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 156,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "ممر خاص للدراجات النارية",
          "ok": false
        },
        {
          "t": "طريق مخصص للدراجات النارية",
          "ok": false
        },
        {
          "t": "ممنوع المرور للدراجات النارية",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Cycles crossing",
          "ok": false
        },
        {
          "t": "Motorbikes Lane",
          "ok": false
        },
        {
          "t": "No entry for motorbikes",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Voie réservée aux deux roues",
          "ok": false
        },
        {
          "t": "Voie résérvée aux deux roues",
          "ok": false
        },
        {
          "t": "Passage interdit aux deux roues",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 157,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "ممنوع وقوف عربات اليد",
          "ok": false
        },
        {
          "t": "طريق مخصص لعربات اليد",
          "ok": false
        },
        {
          "t": "ممنوع مرور عربات اليد",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Not entry for trolleys",
          "ok": true
        },
        {
          "t": "Trolleys cannot be parked here",
          "ok": false
        },
        {
          "t": "Lane reserved for trolleys",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Passage interdit aux poussettes",
          "ok": true
        },
        {
          "t": "Stationnement interdit aux poussettes",
          "ok": false
        },
        {
          "t": "Voie réservée aux poussettes",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 158,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "ممنوع المرور لعموم السيارات",
          "ok": true
        },
        {
          "t": "ممنوع وقوف السيارات",
          "ok": false
        },
        {
          "t": "طريق مخصص للسيارات",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "No entry to all types of motor vehicles",
          "ok": true
        },
        {
          "t": "No parking",
          "ok": false
        },
        {
          "t": "Road reserved for motor vehicles",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Passage interdit aux véhicules de tous genres",
          "ok": true
        },
        {
          "t": "Interdit aux voitures de stationner",
          "ok": false
        },
        {
          "t": "Voie résérvée aux voitures",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 159,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "ممنوع مرور السيارات التي يزيد عرضها عن 2,3 متر",
          "ok": true
        },
        {
          "t": "ممنوع مرور الشاحنات التي يزيد طولها عن 2,3 متر",
          "ok": false
        },
        {
          "t": "ممنوع مرور الشاحنات",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "No entry to trucks exceeding 2.3m in height",
          "ok": false
        },
        {
          "t": "No entry for trucks",
          "ok": false
        },
        {
          "t": "No entry to cars exceeding 2.3m in width",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Passage interdit aux camions de plus de 2,3 m de longueur",
          "ok": false
        },
        {
          "t": "Passage interdit aux camions",
          "ok": false
        },
        {
          "t": "Passage interdit aux voitures de plus de 2,3 m de largeur",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 160,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "اتجاه إجباري للشاحنات",
          "ok": false
        },
        {
          "t": "ممنوع مرور الشاحنات التي يزيد وزنها عن 3.5 طن",
          "ok": false
        },
        {
          "t": "ممنوع مرور الشاحنات التي يفوق علوها عن 3,5 متر",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "No entry to trucks exceeding 3.5 tons in weight",
          "ok": false
        },
        {
          "t": "No entry to trucks exceeding 3.5 m in height",
          "ok": true
        },
        {
          "t": "Compulsory direction for trucks",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Passage interdit aux camions de plus de 3.5 tonnes",
          "ok": false
        },
        {
          "t": "Passage interdit aux camions de plus de 3,5 m de hauteur",
          "ok": true
        },
        {
          "t": "Direction obligatoire pour les camions",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 161,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "ممنوع مرور الشاحنات التي تزيد حمولتها عن 6,5 طن",
          "ok": false
        },
        {
          "t": "ممنوع مرور الشاحنات التي يفوق طولها عن 10 أمتار",
          "ok": true
        },
        {
          "t": "ممنوع زيادة الحمولة أكثر من 10 أمتار",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "No entry to trucks carrying more than 6.5 tons of cargo",
          "ok": false
        },
        {
          "t": "No entry to trucks exceeding 10m in height",
          "ok": true
        },
        {
          "t": "Cargo cannot exceed 10m",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Passage interdit aux camions transportant plus de 6.5 tonnes de cargaison",
          "ok": false
        },
        {
          "t": "Passage interdit aux aux camions de plus de 10 m de longueur",
          "ok": true
        },
        {
          "t": "La cargaison ne doit pas dépasser les 10 m en hauteur",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 162,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "ممنوع مرور الشاحنات التي تزيد حمولة كل دولاب منها عن 7 أطنان",
          "ok": false
        },
        {
          "t": "ممنوع مرور الشاحنات التي تزيد حمولتها عن 7 طن",
          "ok": true
        },
        {
          "t": "ممنوع مرور الشاحنات التي يفوق علوها عن 7 أمتار",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "No entry to trucks exceeding 7m in height",
          "ok": false
        },
        {
          "t": "No entry to trucks exceeding 7 tons/wheel",
          "ok": false
        },
        {
          "t": "No entry to trucks carrying more than 7 tons of cargo",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Passage interdit aux camions de plus de 7 m de hauteur",
          "ok": false
        },
        {
          "t": "Passage interdit aux camions portant plus de 7 tonnes par pneu",
          "ok": false
        },
        {
          "t": "Passage interdit aux camions transportant plus de 7 tonnes de cargaison",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 163,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "بداية الإشارات الممنوعة",
          "ok": false
        },
        {
          "t": "ممنوع السرعة",
          "ok": false
        },
        {
          "t": "نهاية الإشارات الممنوعة",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Start of restriction signs",
          "ok": false
        },
        {
          "t": "No speeding",
          "ok": false
        },
        {
          "t": "End of restriction sign",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Début de signalisation restrictive",
          "ok": false
        },
        {
          "t": "Excès de vitesse interdit",
          "ok": false
        },
        {
          "t": "Fin de signalisation restrictive",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 164,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "تحديد السرعة",
          "ok": false
        },
        {
          "t": "بداية تحديد السرعة",
          "ok": false
        },
        {
          "t": "نهاية تحديد السرعة",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Speed limit",
          "ok": false
        },
        {
          "t": "Start of speed limit",
          "ok": false
        },
        {
          "t": "End of speed limit",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Limite de vitesse",
          "ok": false
        },
        {
          "t": "Début de limite de vitesse",
          "ok": false
        },
        {
          "t": "Fin de limites de vitesse",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 165,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "اتجاه إجباري على اليسار",
          "ok": false
        },
        {
          "t": "ممنوع الالتفاف على اليمين",
          "ok": false
        },
        {
          "t": "الالتفاف على اليمين",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Turn right",
          "ok": true
        },
        {
          "t": "Compulsory direction to the left",
          "ok": false
        },
        {
          "t": "You cannot turn right",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Tourner à droite",
          "ok": true
        },
        {
          "t": "Obligation de tourner à gauche",
          "ok": false
        },
        {
          "t": "Interdit de tourner à droite",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 166,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "الالتفاف على اليسار",
          "ok": true
        },
        {
          "t": "اتجاه اختياري مستقيم أو يمين",
          "ok": false
        },
        {
          "t": "ممنوع الالتفاف على اليسار",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Turn left",
          "ok": true
        },
        {
          "t": "You can go straight or turn right",
          "ok": false
        },
        {
          "t": "You cannot turn left",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Tourner à gauche",
          "ok": true
        },
        {
          "t": "Obligation d’aller tout droit ou de tourner à droite",
          "ok": false
        },
        {
          "t": "Interdit de tourner à gauche",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 167,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "اتجاه اختياري يمين ويسار",
          "ok": true
        },
        {
          "t": "ممنوع المرور يمين ويسار",
          "ok": false
        },
        {
          "t": "اتجاه إجباري مستقيم",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "You cannot go right or left",
          "ok": false
        },
        {
          "t": "You must go straight",
          "ok": false
        },
        {
          "t": "You can turn right or left",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Interdit de tourner à gauche ou à droite",
          "ok": false
        },
        {
          "t": "Obligation d’aller tout droit",
          "ok": false
        },
        {
          "t": "Il est possible de tourner à gauche ou à droite",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 168,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "اتجاه إجباري للشاحنات لجهة اليمين",
          "ok": false
        },
        {
          "t": "ممنوع الاتجاه نحو اليسار",
          "ok": false
        },
        {
          "t": "اتجاه اختياري يمين أو مستقيم",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Trucks must go right",
          "ok": false
        },
        {
          "t": "You cannot turn left",
          "ok": false
        },
        {
          "t": "You can go straight or turn right",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Obligation aux camions de tourner à droite",
          "ok": false
        },
        {
          "t": "Interdit de tourner à gauche",
          "ok": false
        },
        {
          "t": "Il est possible d’aller tout droit ou de tourner à droite",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 169,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "ممنوع الاتجاه نحو اليسار",
          "ok": false
        },
        {
          "t": "ممر إجباري نحو اليسار",
          "ok": false
        },
        {
          "t": "اتجاه اختياري مستقيم أو يسار",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "You cannot go left",
          "ok": false
        },
        {
          "t": "Compulsory direction to the left",
          "ok": false
        },
        {
          "t": "You can go straight or turn left",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Interdit de tourner à gauche",
          "ok": false
        },
        {
          "t": "Passage obligatoire à gauche",
          "ok": false
        },
        {
          "t": "Il est possible d’aller tout droit ou de tourner à gauche",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 170,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "اتجاه اختياري نحو اليمين",
          "ok": false
        },
        {
          "t": "خط الطريق الرئيسية",
          "ok": false
        },
        {
          "t": "ممر إجباري نحو اليسار",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "You can go right",
          "ok": false
        },
        {
          "t": "Freeway lane",
          "ok": false
        },
        {
          "t": "Compulsory direction to the left",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Il est possible de tourner à droite",
          "ok": false
        },
        {
          "t": "Voie principale",
          "ok": false
        },
        {
          "t": "Passage obligatoire à gauche",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 171,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "اتجاه اختياري مستقيم",
          "ok": false
        },
        {
          "t": "ممنوع الالتفاف إلى اليمين",
          "ok": false
        },
        {
          "t": "ممر إجباري يمين",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Compulsory direction to the right",
          "ok": true
        },
        {
          "t": "You cannot turn right",
          "ok": false
        },
        {
          "t": "You must go straight",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Passage obligatoire à droite",
          "ok": true
        },
        {
          "t": "Interdit de tourner à droite",
          "ok": false
        },
        {
          "t": "Il est possible d’aller tout droit",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 172,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "ممر إجباري يمين أو يسار",
          "ok": true
        },
        {
          "t": "ممنوع الالتفاف يمين أو يسار",
          "ok": false
        },
        {
          "t": "اتجاه أختياري نحو اليمين",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "You cannot turn right or left",
          "ok": false
        },
        {
          "t": "Vehicle can only turn right",
          "ok": false
        },
        {
          "t": "Compulsory direction to the right or the left",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Interdit de tourner à gauche ou à droite",
          "ok": false
        },
        {
          "t": "Il est possible de tourner à droite",
          "ok": false
        },
        {
          "t": "Passage obligatoire à droite ou à gauche",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 173,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "طريق للمشاة والدراجات الهوائية",
          "ok": false
        },
        {
          "t": "طريق مخصص للدراجات الهوائية",
          "ok": false
        },
        {
          "t": "نهاية حلبة الدراجات الهوائية",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Lane reserved for pedestrians and bicycles",
          "ok": false
        },
        {
          "t": "Lane reserved for bicycles",
          "ok": false
        },
        {
          "t": "End of bicycle track",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Voie réservée aux piétons et aux deux roues",
          "ok": false
        },
        {
          "t": "Voie réservée aux deux roues",
          "ok": false
        },
        {
          "t": "Fin de la piste cyclable",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 174,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "نهاية حلبة الدراجات الهوائية",
          "ok": false
        },
        {
          "t": "ممنوع مرور المشاة والدراجات الهوائية",
          "ok": false
        },
        {
          "t": "طريق للمشاة والدراجات فقط",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "No entry for pedestrians and bicycles",
          "ok": false
        },
        {
          "t": "Lane reserved for pedestrians and bicycles",
          "ok": true
        },
        {
          "t": "End of bicycle track",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Passage interdit aux piétons et aux deux roues",
          "ok": false
        },
        {
          "t": "Voie réservée uniquement aux piétons et aux deux roues",
          "ok": true
        },
        {
          "t": "Fin de la piste cyclable",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 175,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "ممنوع الالتفاف يميناً",
          "ok": true
        },
        {
          "t": "اتجاه إجباري يمين",
          "ok": false
        },
        {
          "t": "وجهة السير",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Compulsory direction to the right",
          "ok": false
        },
        {
          "t": "Traffic direction",
          "ok": false
        },
        {
          "t": "You cannot turn right",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Passage obligatoire à droite",
          "ok": false
        },
        {
          "t": "Sens de circulation",
          "ok": false
        },
        {
          "t": "Interdit de tourner à droite",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 176,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "التفاف إلزامي",
          "ok": false
        },
        {
          "t": "وجهة السير",
          "ok": false
        },
        {
          "t": "ممنوع الالتفاف",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Compulsory turn",
          "ok": false
        },
        {
          "t": "Traffic direction",
          "ok": false
        },
        {
          "t": "You cannot turn",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Obligation de tourner",
          "ok": false
        },
        {
          "t": "Sens de circulation",
          "ok": false
        },
        {
          "t": "Interdit de tourner",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 177,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "ممنوع مرور الأوتوبيسات",
          "ok": true
        },
        {
          "t": "طريق مخصص للأوتوبيسات",
          "ok": false
        },
        {
          "t": "نهاية منع تجاوز الأوتوبيسات",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "End of no bus overtaking zone",
          "ok": false
        },
        {
          "t": "Lane reserved for buses",
          "ok": false
        },
        {
          "t": "No entry to buses",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Fin de dépassement interdit aux bus",
          "ok": false
        },
        {
          "t": "Voie réservée aux bus",
          "ok": false
        },
        {
          "t": "Passage interdit aux bus",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 178,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "طريق مخصص للشاحنات",
          "ok": false
        },
        {
          "t": "ممنوع مرور الشاحنات",
          "ok": true
        },
        {
          "t": "ممنوع مرور الشاحنات التي يزيد وزنها عن 6.5 طن",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "No entry to trucks",
          "ok": true
        },
        {
          "t": "No entry to trucks exceeding 6.5 tons in weight",
          "ok": false
        },
        {
          "t": "Lane reserved for trucks",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Passage interdit aux camions",
          "ok": true
        },
        {
          "t": "Passage interdit aux camions dont le poids dépasse les 6.5 tonnes",
          "ok": false
        },
        {
          "t": "Voie réservée aux camions",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 179,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "طريق إلزامي للشاحنات",
          "ok": false
        },
        {
          "t": "ممنوع وقوف الشاحنات",
          "ok": false
        },
        {
          "t": "ممنوع مرور الشاحنات التي تزيد حمولتها عن 6,5 طن",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "No entry to trucks carrying more than 6.5 tons of cargo",
          "ok": true
        },
        {
          "t": "Compulsory direction for trucks",
          "ok": false
        },
        {
          "t": "Trucks cannot park here",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Passage interdit aux camions dont le poids de la cargaison dépasse les 6.5 tonnes",
          "ok": true
        },
        {
          "t": "Route obligatoire pour les camions",
          "ok": false
        },
        {
          "t": "Stationnement interdit aux camions",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 180,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "طريق إلزامي للشاحنات",
          "ok": false
        },
        {
          "t": "ممنوع مرور الشاحنات المحملة بمواد خطرة",
          "ok": false
        },
        {
          "t": "ممنوع مرور الشاحنات التي تجر قاطرة",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Compulsory direction for trucks",
          "ok": false
        },
        {
          "t": "No entry for trucks carrying Hazardous Material",
          "ok": false
        },
        {
          "t": "Not entry to trailer trucks",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Route obligatoire pour les camions",
          "ok": false
        },
        {
          "t": "Passage interdit aux camions transportant des matières dangereuses",
          "ok": false
        },
        {
          "t": "Passage interdit aux camions remorque",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 181,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "موقف لحظة للآليات الزراعية",
          "ok": false
        },
        {
          "t": "طريق مخصص للآليات الزراعية",
          "ok": false
        },
        {
          "t": "ممنوع مرور الآليات الزراعية",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Agricultural machinery not allowed",
          "ok": true
        },
        {
          "t": "Road reserved for agricultural machinery",
          "ok": false
        },
        {
          "t": "One-minute parking for agricultural machinery",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Passage interdit aux véhicules agricoles",
          "ok": true
        },
        {
          "t": "Voie réservée aux véhicules agricoles",
          "ok": false
        },
        {
          "t": "Stationnement à durée limitée pour les véhicules agricoles",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 182,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "انتبه منطقة سير على خطين",
          "ok": false
        },
        {
          "t": "نهاية منع تجاوز الشاحنات",
          "ok": false
        },
        {
          "t": "نهاية منع التجاوز",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "End of no overtaking zone",
          "ok": true
        },
        {
          "t": "Caution, two-lane road",
          "ok": false
        },
        {
          "t": "End of no overtaking for trucks",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Fin de la zone \"dépassement interdit\"",
          "ok": true
        },
        {
          "t": "Attention, route à deux voies",
          "ok": false
        },
        {
          "t": "Fin de la zone \"interdit aux camions de dépasser\"",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 183,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "انتبه منطقة سير على خطين",
          "ok": false
        },
        {
          "t": "طريق مخصص للشاحنات فقط",
          "ok": false
        },
        {
          "t": "نهاية منع تجاوز الشاحنات",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Trucks only",
          "ok": false
        },
        {
          "t": "End of no overtaking for trucks",
          "ok": true
        },
        {
          "t": "Caution, two lane road",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Voie réservée aux camions",
          "ok": false
        },
        {
          "t": "Fin de la zone \"interdit aux camions de dépasser\"",
          "ok": true
        },
        {
          "t": "Attention, route à deux voies",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 184,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "ممنوع الوقوف",
          "ok": true
        },
        {
          "t": "ممنوع التجاوز لجميع المركبات",
          "ok": false
        },
        {
          "t": "ممنوع المرور",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "No parking",
          "ok": true
        },
        {
          "t": "No overtaking for all kinds of vehicles",
          "ok": false
        },
        {
          "t": "No entry",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Stationnement interdit",
          "ok": true
        },
        {
          "t": "Dépassement interdit aux véhicules de tous genres",
          "ok": false
        },
        {
          "t": "Sens interdit",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 185,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "ممنوع الوقوف والتوقف",
          "ok": true
        },
        {
          "t": "ممنوع الوقوف",
          "ok": false
        },
        {
          "t": "ممنوع المرور",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "No stopping and no parking",
          "ok": true
        },
        {
          "t": "No parking",
          "ok": false
        },
        {
          "t": "No entry",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Interdit de s’arrêter et de stationner",
          "ok": true
        },
        {
          "t": "Stationnement interdit",
          "ok": false
        },
        {
          "t": "Sens interdit",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 186,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "ممنوع الوقوف في هذا المكان",
          "ok": false
        },
        {
          "t": "ممنوع المرور بهذا الاتجاه",
          "ok": false
        },
        {
          "t": "اتجاه إجباري مستقيم",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "You must go straight",
          "ok": true
        },
        {
          "t": "No parking in this zone",
          "ok": false
        },
        {
          "t": "No entry in this direction",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Obligation d’aller tout droit",
          "ok": true
        },
        {
          "t": "Interdit de s’arrêter içi",
          "ok": false
        },
        {
          "t": "Interdit de passer dans cette direction",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 187,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "ممنوع الوقوف يساراً",
          "ok": false
        },
        {
          "t": "ممنوع الاتجاه نحو اليسار",
          "ok": false
        },
        {
          "t": "وجهة السير إلى اليسار",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Direction to the left",
          "ok": true
        },
        {
          "t": "No parking on the left",
          "ok": false
        },
        {
          "t": "You cannot turn left",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Direction vers la gauche",
          "ok": true
        },
        {
          "t": "Interdit de stationner à gauche",
          "ok": false
        },
        {
          "t": "Interdit de tourner à gauche",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 188,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "ممنوع الوقوف ناحية اليمين",
          "ok": false
        },
        {
          "t": "ممنوع الاتجاه نحو اليمين",
          "ok": false
        },
        {
          "t": "وجهة السير إلى اليمين",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "No parking on the right",
          "ok": false
        },
        {
          "t": "You cannot turn right",
          "ok": false
        },
        {
          "t": "Direction to the right",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Interdit de stationner à droite",
          "ok": false
        },
        {
          "t": "Interdit de tourner à droite",
          "ok": false
        },
        {
          "t": "Direction vers la droite",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 189,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "موقع توقف",
          "ok": false
        },
        {
          "t": "وجهة سير مستديرة",
          "ok": true
        },
        {
          "t": "ممنوع الالتفاف",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Parking zone",
          "ok": false
        },
        {
          "t": "Roundabout ahead",
          "ok": true
        },
        {
          "t": "You cannot turn",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Zone de stationnement",
          "ok": false
        },
        {
          "t": "Rond point",
          "ok": true
        },
        {
          "t": "Interdit de tourner",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 190,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "أدنى سرعة إجبارية",
          "ok": true
        },
        {
          "t": "ممنوع الوقوف أكثر من ثلاثين دقيقة",
          "ok": false
        },
        {
          "t": "أقصى سرعة إجبارية",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "You cannot park for more than 30 minutes",
          "ok": false
        },
        {
          "t": "Mandatory upper speed",
          "ok": false
        },
        {
          "t": "Mandatory lower speed",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Interdit de stationner pour plus de 30 minutes",
          "ok": false
        },
        {
          "t": "Vitesse maximale obligatoire",
          "ok": false
        },
        {
          "t": "Vitesse minimale obligatoire",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 191,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "نهاية أدنى سرعة",
          "ok": true
        },
        {
          "t": "السرعة القصوى 30",
          "ok": false
        },
        {
          "t": "ممنوع الوقوف أكثر من ثلاثين دقيقة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Maximum speed: 30 km/h",
          "ok": false
        },
        {
          "t": "You cannot park for more than 30 minutes",
          "ok": false
        },
        {
          "t": "End of mandatory lower speed",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Vitesse maximale: 30 km/heure",
          "ok": false
        },
        {
          "t": "Interdit de stationner pour plus de 30 minutes",
          "ok": false
        },
        {
          "t": "Fin de vitesse minimale obligatoire",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 192,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "انتبه طريق منزلق",
          "ok": false
        },
        {
          "t": "يجب نزع السلاسل المعدنية",
          "ok": false
        },
        {
          "t": "السيارات المجهزة بسلاسل معدنية فقط",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Caution, slippery road ahead",
          "ok": false
        },
        {
          "t": "Tyre chains must be removed",
          "ok": false
        },
        {
          "t": "Vehicles equipped with metal chains only",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Attention, route glissante",
          "ok": false
        },
        {
          "t": "Enlever les chaînes à neige",
          "ok": false
        },
        {
          "t": "Véhicules équipés de chaines à neige uniquement",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 193,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "طريق للمشاة",
          "ok": true
        },
        {
          "t": "ممنوع المرور للمشاة",
          "ok": false
        },
        {
          "t": "منتزه",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Park",
          "ok": false
        },
        {
          "t": "No entry for pedestrians",
          "ok": false
        },
        {
          "t": "Lane reserved for pedestrians",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Parc",
          "ok": false
        },
        {
          "t": "Passage interdit aux piétons",
          "ok": false
        },
        {
          "t": "Voie réservée aux piétons",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 194,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "ممر للمشاة فوق الطريق",
          "ok": false
        },
        {
          "t": "نهاية طريق للمشاة",
          "ok": true
        },
        {
          "t": "طريق مخصص للمشاة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "End of pedestrian Lane",
          "ok": true
        },
        {
          "t": "Lane reserved for pedestrians",
          "ok": false
        },
        {
          "t": "Upper ground pedestrian crossing",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Fin de la voie réservée aux piétons",
          "ok": true
        },
        {
          "t": "Voie réservée aux piétons",
          "ok": false
        },
        {
          "t": "Passage piéton au-dessus de la route",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 195,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "ممنوع وقوف الدراجات الهوائية",
          "ok": false
        },
        {
          "t": "ممنوع مرور الدراجات الهوائية",
          "ok": false
        },
        {
          "t": "حلبة مخصصة للدراجات الهوائية",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Bicycles track",
          "ok": true
        },
        {
          "t": "No parking for bicycles",
          "ok": false
        },
        {
          "t": "No entry for bicycles",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Piste cyclable",
          "ok": true
        },
        {
          "t": "Stationnement interdit aux deux roues",
          "ok": false
        },
        {
          "t": "Passage interdit aux deux roues",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 196,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "اتجاه إلزامي نحو اليسار",
          "ok": false
        },
        {
          "t": "ممنوع الوقوف يساراً",
          "ok": false
        },
        {
          "t": "ممنوع الالتفاف يساراً",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Compulsory direction to the left",
          "ok": false
        },
        {
          "t": "No parking on the left",
          "ok": false
        },
        {
          "t": "Cannot turn left",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Obligation de tourner à gauche",
          "ok": false
        },
        {
          "t": "Interdit de stationner à gauche",
          "ok": false
        },
        {
          "t": "Interdit de tourner à gauche",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 197,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "انتبه جسر متحرك",
          "ok": false
        },
        {
          "t": "طريق على خطين موصول بجسر",
          "ok": false
        },
        {
          "t": "مستشفى",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Hospital",
          "ok": true
        },
        {
          "t": "Two- lane road connected to a bridge",
          "ok": false
        },
        {
          "t": "Caution, moving bridge ahead",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Hopital",
          "ok": true
        },
        {
          "t": "Route à deux voies connectée à un pont",
          "ok": false
        },
        {
          "t": "Attention, pont mobile",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 198,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "انتبه ممر للمشاة",
          "ok": true
        },
        {
          "t": "انتبه ممنوع مرور المشاة",
          "ok": false
        },
        {
          "t": "نهاية طريق للمشاة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "End of pedestrian lane",
          "ok": false
        },
        {
          "t": "Caution, pedestrian crossing",
          "ok": true
        },
        {
          "t": "Caution, no entry to pedestrians",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Fin de la voie réservée aux piétons",
          "ok": false
        },
        {
          "t": "Attention, passage piéton",
          "ok": true
        },
        {
          "t": "Attention, passage interdit aux piétons",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 199,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "حلبة مخصصة للدراجات الهوائية",
          "ok": false
        },
        {
          "t": "يمنع ركوب الدراجات الهوائية",
          "ok": false
        },
        {
          "t": "ممر مخصص للدراجات",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "No entry for bicycles",
          "ok": false
        },
        {
          "t": "Lane reserved for bikes",
          "ok": true
        },
        {
          "t": "Bicycle track",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Passage interdit aux deux roues",
          "ok": false
        },
        {
          "t": "Voie réservée aux deux roues",
          "ok": true
        },
        {
          "t": "Piste cyclable",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 200,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "نقطة التقاء خطين",
          "ok": false
        },
        {
          "t": "طريق يصل بخط رئيسي",
          "ok": false
        },
        {
          "t": "طريق غير نافذ",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Lanes merge ahead",
          "ok": false
        },
        {
          "t": "Merger with a freeway ahead",
          "ok": false
        },
        {
          "t": "Dead end road",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Point de rencontre de deux voies",
          "ok": false
        },
        {
          "t": "Chemin menant à une route principale",
          "ok": false
        },
        {
          "t": "Impasse",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 201,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "انتبه مدرج طيران",
          "ok": false
        },
        {
          "t": "انتبه جسر",
          "ok": false
        },
        {
          "t": "أوتوستراد",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Caution, airport runway",
          "ok": false
        },
        {
          "t": "Caution, bridge",
          "ok": false
        },
        {
          "t": "Highway",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Attention, piste de décollage et d’atterrissage",
          "ok": false
        },
        {
          "t": "Attention, pont",
          "ok": false
        },
        {
          "t": "Autoroute",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 202,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "جسر فوق الطريق",
          "ok": false
        },
        {
          "t": "نهاية الأوتوستراد",
          "ok": true
        },
        {
          "t": "انتبه طريق ضيق",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Caution, narrow road ahead",
          "ok": false
        },
        {
          "t": "Bridge above the road",
          "ok": false
        },
        {
          "t": "End of freeway",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Attention, route étroite",
          "ok": false
        },
        {
          "t": "Pont au-dessus de la route",
          "ok": false
        },
        {
          "t": "Fin de l’autoroute",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 203,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "جسر",
          "ok": false
        },
        {
          "t": "نفق",
          "ok": true
        },
        {
          "t": "انتبه طريق وعرة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Caution, rough road ahead",
          "ok": false
        },
        {
          "t": "Tunnel",
          "ok": true
        },
        {
          "t": "Bridge",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Attention, route rugueuse",
          "ok": false
        },
        {
          "t": "Tunnel",
          "ok": true
        },
        {
          "t": "Pont",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 204,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "للأطباء فقط",
          "ok": false
        },
        {
          "t": "مركز نجدة - مساعدة",
          "ok": true
        },
        {
          "t": "موقف مخصص للمعاقين",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "For doctors only",
          "ok": false
        },
        {
          "t": "Parking for the disabled",
          "ok": false
        },
        {
          "t": "Help center",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Réservé aux médecins",
          "ok": false
        },
        {
          "t": "Zone de stationnement réservée aux handicapés",
          "ok": false
        },
        {
          "t": "Centre d’assistance",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 205,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "ممنوع وقوف المعاقين",
          "ok": false
        },
        {
          "t": "موقف لحظة",
          "ok": false
        },
        {
          "t": "موقف مخصص للمعوقين",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "No parking for the disabled",
          "ok": false
        },
        {
          "t": "One-minute parking",
          "ok": false
        },
        {
          "t": "Parking reserved for the disabled",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Stationnement interdit aux handicapés",
          "ok": false
        },
        {
          "t": "Stationnement à durée limitée",
          "ok": false
        },
        {
          "t": "Zone de stationnement réservée aux handicapés",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 206,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "ممنوع الوقوف",
          "ok": false
        },
        {
          "t": "موقف",
          "ok": false
        },
        {
          "t": "موقف لحظة",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Parking",
          "ok": false
        },
        {
          "t": "One-minute parking",
          "ok": true
        },
        {
          "t": "Parking not allowed",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Zone de stationnement",
          "ok": false
        },
        {
          "t": "Stationnement à durée limitée",
          "ok": true
        },
        {
          "t": "Stationnement interdit",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 207,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "موقف تاكسي",
          "ok": true
        },
        {
          "t": "موقف للعموم - ممنوع للتاكسي أكثر من سيارتين",
          "ok": false
        },
        {
          "t": "ممنوع وقوف سيارات التاكسي",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Parking for all - not more than two taxi cars allowed",
          "ok": false
        },
        {
          "t": "Taxis not allowed to park here",
          "ok": false
        },
        {
          "t": "Taxi stop",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Zone de stationnement pour tous genres de véhicules- deux voitures taxi au maximum",
          "ok": false
        },
        {
          "t": "Stationnement interdit aux taxis",
          "ok": false
        },
        {
          "t": "Zone de stationnement pour taxis",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 208,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "إزالة فورية",
          "ok": false
        },
        {
          "t": "استعلامات",
          "ok": false
        },
        {
          "t": "شرطة",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Remove immediately",
          "ok": false
        },
        {
          "t": "Inquiries",
          "ok": false
        },
        {
          "t": "Police",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Enlèvement immédiat",
          "ok": false
        },
        {
          "t": "Information",
          "ok": false
        },
        {
          "t": "Police",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 209,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "محطة وقود",
          "ok": false
        },
        {
          "t": "استعلامات",
          "ok": true
        },
        {
          "t": "مركز انترنت",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Internet Center",
          "ok": false
        },
        {
          "t": "Petrol station",
          "ok": false
        },
        {
          "t": "Inquiries",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Centre d’internet",
          "ok": false
        },
        {
          "t": "Station service",
          "ok": false
        },
        {
          "t": "Information",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 210,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "موقف مخصص للشرطة",
          "ok": false
        },
        {
          "t": "إطفاء",
          "ok": false
        },
        {
          "t": "شرطة البلدية",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Municipality police",
          "ok": true
        },
        {
          "t": "Parking reserved for the police",
          "ok": false
        },
        {
          "t": "Fire Brigade",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Police municipale",
          "ok": true
        },
        {
          "t": "Zone de stationnement pour police",
          "ok": false
        },
        {
          "t": "Pompiers",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 211,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "تقاطع خطر",
          "ok": false
        },
        {
          "t": "انعطاف غير مباشر إلى اليسار",
          "ok": false
        },
        {
          "t": "خط الطريق الرئيسية",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Freeway",
          "ok": true
        },
        {
          "t": "Dangerous intersection ahead",
          "ok": false
        },
        {
          "t": "Indirect turn to the left",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Voie principale",
          "ok": true
        },
        {
          "t": "Intersection dangereuse",
          "ok": false
        },
        {
          "t": "Virage indirect vers la gauche",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 212,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "موقف",
          "ok": true
        },
        {
          "t": "موقف لحظة",
          "ok": false
        },
        {
          "t": "ممنوع الوقوف",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Parking",
          "ok": true
        },
        {
          "t": "One-minute parking",
          "ok": false
        },
        {
          "t": "No parking",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Zone de stationnement",
          "ok": true
        },
        {
          "t": "Stationnement à durée limitée",
          "ok": false
        },
        {
          "t": "Stationnement interdit",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 213,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "مركز للتصليح",
          "ok": false
        },
        {
          "t": "مطعم",
          "ok": false
        },
        {
          "t": "فندق",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Hotel",
          "ok": true
        },
        {
          "t": "Restaurant",
          "ok": false
        },
        {
          "t": "Repair Center",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Hôtel",
          "ok": true
        },
        {
          "t": "Restaurant",
          "ok": false
        },
        {
          "t": "Garage",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 214,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "استعلامات",
          "ok": false
        },
        {
          "t": "مرطبات",
          "ok": false
        },
        {
          "t": "مطعم",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Restaurant",
          "ok": true
        },
        {
          "t": "Inquiries",
          "ok": false
        },
        {
          "t": "Refreshments",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Restaurant",
          "ok": true
        },
        {
          "t": "Information",
          "ok": false
        },
        {
          "t": "Rafraîchissements",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 215,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "مطعم",
          "ok": false
        },
        {
          "t": "هاتف",
          "ok": true
        },
        {
          "t": "محطة وقود",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Petrol station",
          "ok": false
        },
        {
          "t": "Public phone",
          "ok": true
        },
        {
          "t": "Restaurant",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Station service",
          "ok": false
        },
        {
          "t": "Téléphone publique",
          "ok": true
        },
        {
          "t": "Restaurant",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 216,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "محطة وقود",
          "ok": true
        },
        {
          "t": "مركز للتصليح",
          "ok": false
        },
        {
          "t": "مطعم",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Petrol station",
          "ok": true
        },
        {
          "t": "Repair Center",
          "ok": false
        },
        {
          "t": "Restaurant",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Station service",
          "ok": true
        },
        {
          "t": "Garage",
          "ok": false
        },
        {
          "t": "Restaurant",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 217,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "خط سير مخصص للباصات",
          "ok": false
        },
        {
          "t": "ممنوع وقوف الباصات",
          "ok": false
        },
        {
          "t": "موقف باص",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Lane reserved for buses",
          "ok": false
        },
        {
          "t": "Buses are not allowed to stop here",
          "ok": false
        },
        {
          "t": "Bus parking",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Voie réservée aux bus",
          "ok": false
        },
        {
          "t": "Stationnement interdit aux bus",
          "ok": false
        },
        {
          "t": "Zone de stationnement pour bus",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 218,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "موقع توقف ونداء ومساعدة",
          "ok": false
        },
        {
          "t": "موقع للمقطورات والخيم",
          "ok": true
        },
        {
          "t": "ممنوع الوقوف",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "No parking",
          "ok": false
        },
        {
          "t": "Help Center",
          "ok": false
        },
        {
          "t": "Camping & camping cars zone",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Stationnement interdit",
          "ok": false
        },
        {
          "t": "Centre de secours",
          "ok": false
        },
        {
          "t": "Zone de camping et camping cars",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 219,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "خفف السرعة",
          "ok": false
        },
        {
          "t": "انعطاف غير مباشر إلى اليسار",
          "ok": true
        },
        {
          "t": "انعطاف",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Bend ahead",
          "ok": false
        },
        {
          "t": "Reduce Speed",
          "ok": false
        },
        {
          "t": "Indirect bend to the left",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Virage",
          "ok": false
        },
        {
          "t": "Ralentissez",
          "ok": false
        },
        {
          "t": "Virage indirect vers la gauche",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 220,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "خفف السرعة",
          "ok": true
        },
        {
          "t": "انعطاف غير مباشر إلى اليسار",
          "ok": false
        },
        {
          "t": "انعطاف",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Reduce Speed",
          "ok": true
        },
        {
          "t": "Indirect bend to the left",
          "ok": false
        },
        {
          "t": "Bend ahead",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Ralentissez",
          "ok": true
        },
        {
          "t": "Virage indirect vers la gauche",
          "ok": false
        },
        {
          "t": "Virage",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 221,
    "cat": "Signs",
    "ar": {
      "q": "",
      "opts": [
        {
          "t": "انتبه منعطف يمين",
          "ok": false
        },
        {
          "t": "انتبه مطبات",
          "ok": true
        },
        {
          "t": "انتبه انخفاضات",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "",
      "opts": [
        {
          "t": "Caution, right bend ahead",
          "ok": false
        },
        {
          "t": "Caution, road Bumps ahead",
          "ok": true
        },
        {
          "t": "Caution, uneven roads ahead",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "",
      "opts": [
        {
          "t": "Attention, virage à droite",
          "ok": false
        },
        {
          "t": "Attention, casse-vitesse",
          "ok": true
        },
        {
          "t": "Attention, abaissement de la route",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 222,
    "cat": "Safety",
    "ar": {
      "q": "إذا كان الطريق مقسوماً إلى مسلكين محددين بخطوط متواصلة أو بفواصل، يجب على السائق:",
      "opts": [
        {
          "t": "عدم اجتياز هذه الخطوط أو الفواصل",
          "ok": true
        },
        {
          "t": "السير في الاتجاه المعاكس",
          "ok": false
        },
        {
          "t": "اجتياز هذه الخطوط والفواصل والسير عليها",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "If the road is divided into two lanes with solid lines or other lane separator, the driver:",
      "opts": [
        {
          "t": "Should travel in the opposite direction",
          "ok": false
        },
        {
          "t": "Should cross these lines and drive on it",
          "ok": false
        },
        {
          "t": "Should not cross these lines or other lane separators",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Quand la voie est délimitée par une ligne continue, ou par autres séparateurs de voies, le conducteur",
      "opts": [
        {
          "t": "doit conduire dans l’autre sens",
          "ok": false
        },
        {
          "t": "franchir ou chevaucher cette ligne",
          "ok": false
        },
        {
          "t": "Ne doit pas franchir ni chevaucher cette ligne ou ces séparateurs de voies",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 223,
    "cat": "Safety",
    "ar": {
      "q": "على سائق السيارة، في حالة السير العادي:",
      "opts": [
        {
          "t": "أن يلتزم الجانب الأيمن من الطريق دون تنبيه",
          "ok": true
        },
        {
          "t": "أن يلتزم الجانب الأيسر من الطريق",
          "ok": false
        },
        {
          "t": "أن يتجاوز الخطوط بقصد التجاوز",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "In case of normal traffic, the driver should:",
      "opts": [
        {
          "t": "Keep to the left side of the road",
          "ok": false
        },
        {
          "t": "Cross the dividing lines to overtake",
          "ok": false
        },
        {
          "t": "Keep to the right side of the road",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Lorsque le flux de circulation est normal, le conducteur doit:",
      "opts": [
        {
          "t": "Rouler à gauche",
          "ok": false
        },
        {
          "t": "Franchir les lignes de séparation des voies pour dépasser les autre véhicules",
          "ok": false
        },
        {
          "t": "Rouler à droite",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 224,
    "cat": "Safety",
    "ar": {
      "q": "إذا كان المسلك محدد بخط متقطع محاذ لخط متواصل، أي من هذه الأجوبة صح:",
      "opts": [
        {
          "t": "يسمح للسائق اجتياز الخط المتقطع إذا كان إلى يساره مباشرة",
          "ok": false
        },
        {
          "t": "لا يسمح للسائق اجتياز الخط المتواصل فيما إذا كان إلى يساره مباشرة",
          "ok": false
        },
        {
          "t": "يحظر على السائق: اجتياز الخط المتواصل فيما إذا كان إلى يساره مباشرة",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "If the Lane is marked with o solid line and o broken line, which one of the following statements is correct?",
      "opts": [
        {
          "t": "The driver may change lanes if the broken line is to the left",
          "ok": false
        },
        {
          "t": "The driver may change lanes if the solid line is to the left",
          "ok": true
        },
        {
          "t": "The driver may not change lanes if the solid line is to the left",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Quand la voie est délimitée par deux lignes adjacentes, l’une continue et l’autre discontinue (pointillée):",
      "opts": [
        {
          "t": "Il est permis au conducteur de franchir la ligne discontinue si cette ligne est directement à sa gauche",
          "ok": false
        },
        {
          "t": "Il n’est pas permis au conducteur de franchir la ligne discontinue si cette ligne est directement à sa gauche",
          "ok": true
        },
        {
          "t": "Il n’est pas permis au conducteur de franchir la ligne continue si cette ligne est directement à sa gauche",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 225,
    "cat": "Law",
    "ar": {
      "q": "تخصص الأرصفة، عند وجودها:",
      "opts": [
        {
          "t": "للمشاة وعربات الأولاد والمرضى والمقعدين المدفوعين بالأيدي",
          "ok": true
        },
        {
          "t": "لوضع أي شيء يعيق سير المنتفعين",
          "ok": false
        },
        {
          "t": "لإيقاف السيارة في حال السماح بذلك",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Pavements are intended:",
      "opts": [
        {
          "t": "To park vehicles, when parking is allowed",
          "ok": false
        },
        {
          "t": "To put anything that obstructs the use of the pavement",
          "ok": false
        },
        {
          "t": "To be used by pedestrians, children trolleys, the sick, and the disabled",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "La chaussée sert à:",
      "opts": [
        {
          "t": "Stationner le véhicule là où c’est permis",
          "ok": false
        },
        {
          "t": "Ranger de côté toute chose qui empêche la circulation sur la route",
          "ok": false
        },
        {
          "t": "La circulation des piétons, poussettes, personnes malades et handicapées",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 226,
    "cat": "Safety",
    "ar": {
      "q": "على السائق الذي يتأهب لإدخال تغيير هام في سرعة مركبته أو اتجاهها:",
      "opts": [
        {
          "t": "أن يتجاوز الخطوط المتقطعة دون أي سابق إنذار",
          "ok": false
        },
        {
          "t": "أن يتأكد مسبقاً من إمكانية إجراء ذلك بدون خطر وأن ينبه غيره إلى ذلك",
          "ok": true
        },
        {
          "t": "أن يتجاوز الخطوط المتواصلة فيما إذا كانت إلى يساره مباشرة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "When drastically changing speed or direction, the driver should:",
      "opts": [
        {
          "t": "Check there is no danger, and give appropriate signals to other road users",
          "ok": true
        },
        {
          "t": "Cross the solid line if the solid line is on his left",
          "ok": false
        },
        {
          "t": "Cross the broken line without any signaling",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Un conducteur qui veut changer drastiquement de vitesse ou de direction doit:",
      "opts": [
        {
          "t": "S’assurer qu’il peut le faire sans danger et donner un signal",
          "ok": true
        },
        {
          "t": "Franchir la ligne continue si cette ligne est directement à sa gauche",
          "ok": false
        },
        {
          "t": "Franchir la ligne discontinue sans donner un signal",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 227,
    "cat": "Safety",
    "ar": {
      "q": "على السائق أن لا يستعمل المكابح في السير فجأة إلا:",
      "opts": [
        {
          "t": "بداعي التوقف",
          "ok": false
        },
        {
          "t": "بداعي تجربتها",
          "ok": false
        },
        {
          "t": "بداعي الخطر",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "Sudden braking is allowed only:",
      "opts": [
        {
          "t": "In case of danger",
          "ok": true
        },
        {
          "t": "If the driver needs to stop the car",
          "ok": false
        },
        {
          "t": "If the driver needs to test the brakes",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Le conducteur ne doit pas freiner brusquement, sauf",
      "opts": [
        {
          "t": "Pour éviter un danger",
          "ok": true
        },
        {
          "t": "Pour s’arrêter",
          "ok": false
        },
        {
          "t": "Pour essayer les freins",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 228,
    "cat": "Safety",
    "ar": {
      "q": "على السائق أن يلتزم جانب:",
      "opts": [
        {
          "t": "اليسار عندما يريد سائق آخر تجاوزه",
          "ok": false
        },
        {
          "t": "اليسار من الطريق عندما يقبل عليه سائق آخر من الجهة المعاكسة",
          "ok": false
        },
        {
          "t": "اليمين من الطريق عندما يقبل عليه سائق آخر من الجهة المعاكسة",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "The driver should keep to:",
      "opts": [
        {
          "t": "The left, when another driver is overtaking him",
          "ok": false
        },
        {
          "t": "The left, when another vehicle is heading towards him way from the opposite direction",
          "ok": false
        },
        {
          "t": "The right, when another vehicle is heading towards him way from the opposite direction",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Le conducteur doit rouler:",
      "opts": [
        {
          "t": "À gauche, quand un autre conducteur est en train de le dépasser",
          "ok": false
        },
        {
          "t": "À gauche, quand un autre véhicule se dirige vers lui dans l’autre sens",
          "ok": false
        },
        {
          "t": "À droite, quand un autre véhicule se dirige vers lui dans l’autre sens",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 229,
    "cat": "Safety",
    "ar": {
      "q": "يحظر على السائق:",
      "opts": [
        {
          "t": "تجاوز سائق آخر من الجانب الأيسر عندما تكون الرؤية كافية",
          "ok": false
        },
        {
          "t": "السير على الجانب الأيمن، عندما يقبل عليه من الجهة المقابلة سائق آخر",
          "ok": false
        },
        {
          "t": "تجاوز الفرق العسكرية وقوى الأمن والمواكب على اختلاف أنواعها وهي في حالة السير",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "Drivers are strictly prohibited to:",
      "opts": [
        {
          "t": "Travel on the right side of the road when another vehicle is heading towards him from the opposite direction",
          "ok": false
        },
        {
          "t": "Overtake traveling military or police motorcades, or other processions",
          "ok": true
        },
        {
          "t": "Overtake from the left when there is enough visibility",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Il est interdit au conducteur de:",
      "opts": [
        {
          "t": "Circuler à droite, quand un autre véhicule se dirige vers lui de l’autre sens",
          "ok": false
        },
        {
          "t": "Dépasser les convois militaires, policiers, ou autres qui sont en état de circulation",
          "ok": true
        },
        {
          "t": "Dépasser un autre véhicule par la gauche quand la visibilité est bonne",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 230,
    "cat": "Safety",
    "ar": {
      "q": "يحظر على سائقي المركبات:",
      "opts": [
        {
          "t": "أن يوقفوا محركات مركباتهم عن الدوران بقصد تسييرها في المنحدرات بقوة اندفاعها",
          "ok": true
        },
        {
          "t": "أن يتمهلوا بالسير على الجانب الأيسر",
          "ok": false
        },
        {
          "t": "أن يسيروا بالاتجاه المحدد",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Drivers are strictly prohibited to:",
      "opts": [
        {
          "t": "Move slowly on the left side of the road",
          "ok": false
        },
        {
          "t": "Travel in the designated direction",
          "ok": false
        },
        {
          "t": "Drive in neutral with the intention to drive the vehicle solely through downforce",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Il est interdit au conducteur de:",
      "opts": [
        {
          "t": "Rouler lentement sur le côté gauche de la route",
          "ok": false
        },
        {
          "t": "Circuler dans la direction indiquée",
          "ok": false
        },
        {
          "t": "Conduire au point mort sur une descente",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 231,
    "cat": "Safety",
    "ar": {
      "q": "يحظر على سائق المركبة:",
      "opts": [
        {
          "t": "يجري مناورة عكس الاتجاه(Tour Demi) في وسط الطريق العام ضمن المناطق المأهولة",
          "ok": true
        },
        {
          "t": "أن يتأكد من إجراء مناورة التجاوز دون خطر",
          "ok": false
        },
        {
          "t": "أن يسير بالاتجاه المحدد",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Drivers are strictly prohibited to:",
      "opts": [
        {
          "t": "Check there is no danger before overtaking",
          "ok": false
        },
        {
          "t": "Travel in the designated direction",
          "ok": false
        },
        {
          "t": "Make a U-turn in the middle of the road in a populated area",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Il est interdit au conducteur de:",
      "opts": [
        {
          "t": "S’assurer qu’il peut effectuer le dépassement sans aucun danger pour lui ou pour autrui",
          "ok": false
        },
        {
          "t": "Rouler dans le sens indiqué",
          "ok": false
        },
        {
          "t": "Faire demi-tour au milieu de la route dans une zone peuplée",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 232,
    "cat": "Safety",
    "ar": {
      "q": "يحظر على السائق أن:",
      "opts": [
        {
          "t": "يتأكد من إجراء التجاوز دون خطر",
          "ok": false
        },
        {
          "t": "أن يسير بالاتجاه المحدد",
          "ok": false
        },
        {
          "t": "يسير بغير الاتجاه المحدد",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "Drivers are strictly prohibited to:",
      "opts": [
        {
          "t": "Check there is no danger before overtaking",
          "ok": false
        },
        {
          "t": "Travel in the designated direction",
          "ok": false
        },
        {
          "t": "Travel in other than the designated direction",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Il est interdit au conducteur de:",
      "opts": [
        {
          "t": "S’assurer qu’il peut effectuer le dépassement sans aucun danger pour lui ou pour autrui",
          "ok": false
        },
        {
          "t": "Rouler dans le sens indiqué",
          "ok": false
        },
        {
          "t": "Rouler dans un sens autre que le sens indiqué",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 233,
    "cat": "Safety",
    "ar": {
      "q": "يحظر على السائق أن:",
      "opts": [
        {
          "t": "السير على الجانب الأيمن من الطريق",
          "ok": false
        },
        {
          "t": "أن يتأكد من إجراء مناورة التجاوز دون خطر",
          "ok": false
        },
        {
          "t": "غسل المركبات على الطريق العام",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "Drivers are strictly prohibited to:",
      "opts": [
        {
          "t": "Travel on the right side of the road",
          "ok": false
        },
        {
          "t": "Check there is no danger before overtaking",
          "ok": false
        },
        {
          "t": "Wash their vehicles on the freeway",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Il est interdit au conducteur de:",
      "opts": [
        {
          "t": "Rouler à droite",
          "ok": false
        },
        {
          "t": "S’assurer qu’il peut effectuer le dépassement sans aucun danger pour lui ou pour autrui",
          "ok": false
        },
        {
          "t": "Laver son véhicule sur la route",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 234,
    "cat": "Safety",
    "ar": {
      "q": "على السائق أن:",
      "opts": [
        {
          "t": "أن لا يأخذ بعين الاعتبار وضعية الطرق وحالتها وكثافة السير",
          "ok": false
        },
        {
          "t": "يزيد السرعة عندما تكون الرؤية سيئة",
          "ok": false
        },
        {
          "t": "يخفف السرعة أو أن يتوقف كلما أوجبت الظروف وخاصة عندما تكون الرؤية سيئة",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "The driver:",
      "opts": [
        {
          "t": "Should reduce his speed or stop completely when the conditions surrounding him dictate so, especially when visibility is really bad",
          "ok": true
        },
        {
          "t": "Should not take into consideration the condition of the road or the traffic density",
          "ok": false
        },
        {
          "t": "Should increase his speed when visibility is low",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Le conducteur",
      "opts": [
        {
          "t": "doit ralentir ou même s’arrêter quand les conditions de la circulation le nécessitent, ou quand la visibilité n’est pas bonne",
          "ok": true
        },
        {
          "t": "ne doit pas prendre en considération l’état de la route et ni la densité du trafic sur la route",
          "ok": false
        },
        {
          "t": "doit accélérer quand la visibilité n’est pas bonne",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 235,
    "cat": "Safety",
    "ar": {
      "q": "على السائق:",
      "opts": [
        {
          "t": "التلاقي على اليسار",
          "ok": false
        },
        {
          "t": "التجاوز على اليمين عندما تكون الطريق ذات مسرب واحد",
          "ok": false
        },
        {
          "t": "التجاوز على اليسار",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "The driver should:",
      "opts": [
        {
          "t": "Overtake from the left",
          "ok": true
        },
        {
          "t": "Overtake from the right on single lane roads",
          "ok": false
        },
        {
          "t": "Take the left",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Le conducteur doit:",
      "opts": [
        {
          "t": "Dépasser par la gauche",
          "ok": true
        },
        {
          "t": "Dépasser par la droite sur les routes à voie unique",
          "ok": false
        },
        {
          "t": "Rouler à droite",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 236,
    "cat": "Safety",
    "ar": {
      "q": "على السائق في حال التلاقي:",
      "opts": [
        {
          "t": "أن يلتزم خط الوسط في حال كانت الطريق مسلك واحد",
          "ok": false
        },
        {
          "t": "أن يلتزم الجهة اليسار من الطريق بقدر ما يسمح وجود سالكين آخرين عليها",
          "ok": false
        },
        {
          "t": "أن يلتزم الجهة اليمين من الطريق بقدر ما يسمح وجود سالكين آخرين عليها",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "When a driver is passing a vehicle, the driver should:",
      "opts": [
        {
          "t": "Keep to the middle if it is a single lane road",
          "ok": false
        },
        {
          "t": "Keep to the left side of the road as much as possible with other road users around",
          "ok": false
        },
        {
          "t": "Keep to the right side of the road as much as possible with other road users around",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "En cas de croisement, le conducteur doit:",
      "opts": [
        {
          "t": "Circuler au milieu de la route sur les routes à voie unique",
          "ok": false
        },
        {
          "t": "Conserver la gauche autant que possible",
          "ok": false
        },
        {
          "t": "Conserver la droite autant que possible",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 237,
    "cat": "Safety",
    "ar": {
      "q": "على السائق قبل الشروع بالتجاوز:",
      "opts": [
        {
          "t": "عدم مراعاة تدابير السير الممكن اتخاذها ضمن المناطق المأهولة",
          "ok": false
        },
        {
          "t": "أن يقوم بالتجاوز حتى ولو باشر السائق الذي يتبعه بمناورة تجاوز مماثلة",
          "ok": false
        },
        {
          "t": "أن يتأكد من أن من يتبعه من السائقين لم يباشر بعد مناورة تجاوز مماثلة",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "Before overtaking, the driver should:",
      "opts": [
        {
          "t": "Should not take into consideration driving decorum when in populated areas",
          "ok": false
        },
        {
          "t": "Overtake, even if the driver behind have have already initiated a similar overtake",
          "ok": false
        },
        {
          "t": "Check that drivers behind him have not initiated a similar overtake",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Avant d’effectuer un dépassement, le conducteur",
      "opts": [
        {
          "t": "Ne doit pas respecter les pratiques de conduite dans les zones peuplées",
          "ok": false
        },
        {
          "t": "Peut se lancer même si un conducteur derrière lui a initié un dépassement lui aussi",
          "ok": false
        },
        {
          "t": "Doit s’assurer que les conducteurs derrière lui n’ont pas initié un dépassement eux aussi",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 238,
    "cat": "Safety",
    "ar": {
      "q": "على السائق قبل الشروع بالتجاوز:",
      "opts": [
        {
          "t": "أن ينبه السائق الذي يريد تجاوزه",
          "ok": true
        },
        {
          "t": "له أفضلية التجاوز ولو باشر السائق الذي يتبعه عملية مماثلة",
          "ok": false
        },
        {
          "t": "عدم تنبيه السائق الذي يريد تجاوزه",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Before overtaking, the driver should:",
      "opts": [
        {
          "t": "Know that he has the right to overtake even if the driver behind him is overtaking him",
          "ok": false
        },
        {
          "t": "Not alert the driver that he is about to overtake",
          "ok": false
        },
        {
          "t": "Alert the driver he is about to overtake",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Avant d’effectuer un dépassement, le conducteur:",
      "opts": [
        {
          "t": "À la priorité d’effectuer son dépassement, même si le conducteur derrière lui a initié un dépassement lui aussi",
          "ok": false
        },
        {
          "t": "N’est pas obligé de donner un signal au conducteur qui se trouve derrière lui",
          "ok": false
        },
        {
          "t": "Doit donner un signal au conducteur qu’il voudrait dépasser",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 239,
    "cat": "Safety",
    "ar": {
      "q": "عند التجاوز، يجب على السائق أن:",
      "opts": [
        {
          "t": "يستعمل النصف الأيسر من الطريق، على أن لا يضايق ذلك السائرين في الاتجاه المعاكس",
          "ok": true
        },
        {
          "t": "لا يلتزم اليمين مباشرة بعد التجاوز",
          "ok": false
        },
        {
          "t": "يستعمل النصف الأيسر من الطريق، ولو كان ذلك يضايق السائرين في الاتجاه المعاكس",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "When overtaking, the driver should:",
      "opts": [
        {
          "t": "Not keep to the right immediately before overtaking",
          "ok": false
        },
        {
          "t": "Use the left side of the road, even if it inconveniences drivers traveling on the opposite direction",
          "ok": false
        },
        {
          "t": "Use the left side of the road without inconveniencing drivers traveling on the opposite direction",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "En cas de dépassement, le conducteur:",
      "opts": [
        {
          "t": "N’est pas obligé de rester sur la droite juste après le dépassement",
          "ok": false
        },
        {
          "t": "Peut circuler au milieu de la route même s’il dérange les conducteurs qui circulent dans l’autre sens",
          "ok": false
        },
        {
          "t": "Peut circuler sur le côté gauche de la route, à condition de ne pas déranger les conducteurs qui circulent dans l’autre sens",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 240,
    "cat": "Safety",
    "ar": {
      "q": "يسمح بالتجاوز على اليمين خلافاً للقاعدة:",
      "opts": [
        {
          "t": "في حال أشار السائق بأنه ينوي التوجه إلى اليمين",
          "ok": false
        },
        {
          "t": "لا يسمح بالتجاوز على اليمين",
          "ok": false
        },
        {
          "t": "في المسالك والطرقات التي تحتوي أكثر من مسربين، شرط أن يتأكد السائق أن انتقاله من مسرب إلى آخر لا يسبب خطراً أو إزعاجاً للآخرين",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "As an exception to the rule, overtaking from the right is allowed:",
      "opts": [
        {
          "t": "If the driver signals that he is moving to the right",
          "ok": false
        },
        {
          "t": "Overtaking from the right is not allowed",
          "ok": false
        },
        {
          "t": "On roads that accommodate more than two lanes, provided that the driver’s movement between lanes does not inconvenience or put other road users at risk",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Exceptionellement, il est permis d’effectuer un dépassement par la droite:",
      "opts": [
        {
          "t": "Si le conducteur a donné un signal qu’il voudrait prendre la droite",
          "ok": false
        },
        {
          "t": "Il est interdit d’effectuer un dépassement par la droite",
          "ok": false
        },
        {
          "t": "sur une route à plusieurs voies (plus que deux), à condition que le conducteur s’assure que cette manoeuvre est sans risque et sans gêne pour les autres",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 241,
    "cat": "Safety",
    "ar": {
      "q": "يحظر التجاوز:",
      "opts": [
        {
          "t": "على المنعطفات",
          "ok": true
        },
        {
          "t": "إذا كان الطريق مقسم إلى عدة مسالك محددة بخطوط متقطعة",
          "ok": false
        },
        {
          "t": "على يسار المركبة إذا كانت الطريق محددة بخطوط متقطعة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "It is prohibited to overtake:",
      "opts": [
        {
          "t": "A vehicle from the left, if the road is marked with broken lines",
          "ok": false
        },
        {
          "t": "If the road is broken into multiple lanes with broken lines",
          "ok": false
        },
        {
          "t": "On bends",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Il est interdit d’effectuer un dépassement:",
      "opts": [
        {
          "t": "Par la gauche quand la route est marquée par une ligne discontinue",
          "ok": false
        },
        {
          "t": "Si la route est divisée en plusieurs voies par des lignes discontinues",
          "ok": false
        },
        {
          "t": "Dans les virages",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 242,
    "cat": "Safety",
    "ar": {
      "q": "يحظر التجاوز:",
      "opts": [
        {
          "t": "عن جهة اليمين في جميع الحالات",
          "ok": false
        },
        {
          "t": "على الجسور وفي الأنفاق",
          "ok": true
        },
        {
          "t": "على الطرقات التي لا تحتوي أكثر من مسرب واحد",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "It is prohibited to overtake:",
      "opts": [
        {
          "t": "On bridges and in tunnels",
          "ok": true
        },
        {
          "t": "On single-lane roads",
          "ok": false
        },
        {
          "t": "From the right, whatever the case may be",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Il est interdit d’effectuer un dépassement:",
      "opts": [
        {
          "t": "Sur les ponts et dans les tunnels",
          "ok": true
        },
        {
          "t": "Sur les routes à voie unique",
          "ok": false
        },
        {
          "t": "Par la droite dans tous les cas",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 243,
    "cat": "Safety",
    "ar": {
      "q": "يحظر التجاوز:",
      "opts": [
        {
          "t": "في حال بقاء النصف الأيسر من الطريق حراً",
          "ok": false
        },
        {
          "t": "إذا كان المقصود تجاوزه يسير على المسلك اليمين للطريق",
          "ok": false
        },
        {
          "t": "في حال توقف رتل من السيارات بسبب عرقلة السير أو بسبب وجود إشارة بتوقفها",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "It is prohibited to overtake:",
      "opts": [
        {
          "t": "In case vehicles have stopped because of a traffic obstruction or a sign to do so",
          "ok": true
        },
        {
          "t": "If the left side of the road will be clear after the overtake",
          "ok": false
        },
        {
          "t": "If the vehicle you are overtaking is traveling on the right side of the road",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Il est interdit d’effectuer un dépassement:",
      "opts": [
        {
          "t": "Si plusieurs véhicules sont arrêtés en raison d’une entrave à la circulation, ou d’un signal d’arrêt",
          "ok": true
        },
        {
          "t": "Si le côté gauche de la route sera libre après le dépassement",
          "ok": false
        },
        {
          "t": "Si le véhicule que le conducteur voudrait dépasser circule du côté droit de la route",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 244,
    "cat": "Safety",
    "ar": {
      "q": "يحظر التجاوز:",
      "opts": [
        {
          "t": "في الحالات التي يسمح فيها شكل الطريق المجال الحر في عرضه بالتجاوز بسهولة وسلامة تامة",
          "ok": false
        },
        {
          "t": "إذا كان الطريق مقسم إلى عدة مسالك محددة بخطوط متقطعة",
          "ok": false
        },
        {
          "t": "عند رؤوس الطرقات المرتفعة إذا كانت الرؤية إلى الأمام غير كافية إلا بشرط بقاء النصف الأيسر من الطريق حراً",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "It is prohibited to overtake:",
      "opts": [
        {
          "t": "When the width of the road make for a very easy and safe overtake",
          "ok": false
        },
        {
          "t": "If the road is broken into multiple lanes with broken lines",
          "ok": false
        },
        {
          "t": "At the top edge of ascents, when there is not enough visibility ahead, and when the left side of the road will be clear after the takeover",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Il est interdit d’effectuer un dépassement:",
      "opts": [
        {
          "t": "Si la largeur de la route est suffisante pour effectuer le dépassement facilement et sans danger",
          "ok": false
        },
        {
          "t": "Si les voies de la route sont séparées par des lignes discontinues",
          "ok": false
        },
        {
          "t": "Au sommet d’une montée, lorsque la visibilité n’est pas assez bonne, pourvu que le côté gauche de la route soit libre",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 245,
    "cat": "Safety",
    "ar": {
      "q": "إذا نبهت سيارة من سيارات قوى الأمن أو الإطفائية أو الدفاع المدني أو الإسعاف إلى اقترابها بواسطة الإشارات وجب على سالكي الطريق الآخرين أن:",
      "opts": [
        {
          "t": "التوقف فوراً حيثما وجدوا لتسهيل مرور هذه السيارات",
          "ok": false
        },
        {
          "t": "زيادة سرعتهم لتسهيل مرور هذه السيارات",
          "ok": false
        },
        {
          "t": "يخفضوا سرعتهم وإذا لزم الأمر أن يتوقفوا أو يتنحوا جانباً لتسهيل مرور هذه السيارات",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "If a police car, ambulance, or fire truck gives a signal of approaching, other road users should:",
      "opts": [
        {
          "t": "Increase their speed so as to ease the movement of such vehicle",
          "ok": false
        },
        {
          "t": "Reduce their speed, and if need be, stop or move aside so as to ease the movement of such vehicle",
          "ok": true
        },
        {
          "t": "Stop immediately where they are so as to ease the movement of such vehicle",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Si une voiture de police, une ambulance ou un camion de pompiers, donne un avertissement qu’il s’approche, les usagers des la route doivent:",
      "opts": [
        {
          "t": "Accélérer pour faciliter le passage de ce véhicule",
          "ok": false
        },
        {
          "t": "Ralentir, ou même s’arrêter de côté pour faciliter le passage de ce véhicule",
          "ok": true
        },
        {
          "t": "S’arrêter immédiatement là où ils se trouvent pour faciliter le passage de de ce véhicule",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 246,
    "cat": "Safety",
    "ar": {
      "q": "يحظر التجاوز:",
      "opts": [
        {
          "t": "في الطرقات الجبلية الضيقة أو الانحدار الشديد",
          "ok": true
        },
        {
          "t": "في الطرقات الواسعة",
          "ok": false
        },
        {
          "t": "إذا كان الطريق مقسم إلى عدة مسالك محددة بخطوط متقطعة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "It is prohibited to overtake:",
      "opts": [
        {
          "t": "If the road is broken into multiple lanes with broken lines",
          "ok": false
        },
        {
          "t": "On narrow or steep mountain road",
          "ok": true
        },
        {
          "t": "On wide roads",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Il est interdit d’effectuer un dépassement:",
      "opts": [
        {
          "t": "Si les voies de la route sont séparées par des lignes discontinues",
          "ok": false
        },
        {
          "t": "Sur les routes montagnardes, étroites, ou à forte pente",
          "ok": true
        },
        {
          "t": "Sur les routes larges",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 247,
    "cat": "Safety",
    "ar": {
      "q": "على السائق عند اقترابه من تقاطع طرق:",
      "opts": [
        {
          "t": "أن يتأكد من أن الطريق الذي ينوي قطعه حر",
          "ok": true
        },
        {
          "t": "أن يلتزم الطرف اليمين من الطريق",
          "ok": false
        },
        {
          "t": "المرور دون التثبت من أن الطريق حر",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "On approaching an intersection, the driver should:",
      "opts": [
        {
          "t": "Keep moving without checking first that the road is clear",
          "ok": false
        },
        {
          "t": "Keep to the right side of the road",
          "ok": false
        },
        {
          "t": "Check that the road he is about to cross is clear",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "À l’approche d’une intersection, le conducteur doit:",
      "opts": [
        {
          "t": "Poursuivre son chemin sans vérifier s’il y a d’autres véhicules sur la route",
          "ok": false
        },
        {
          "t": "Prendre sa droite",
          "ok": false
        },
        {
          "t": "Vérifier que la route qu’il désire croiser est libre",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 248,
    "cat": "Safety",
    "ar": {
      "q": "على السائق الذي يتأهب لترك طريق من أجل سلوك طريق آخر واقع إلى يمينه:",
      "opts": [
        {
          "t": "أن يميل إلى اليسار دون أن يتعدى محور الطريق",
          "ok": false
        },
        {
          "t": "أن يلتزم الطرف الأيسر من الطريق",
          "ok": false
        },
        {
          "t": "أن يلتزم الطرف اليمين من الطريق",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "A driver who is about to leave the road he is on to another road on the right should:",
      "opts": [
        {
          "t": "Tilt a little to the left but remain on the road",
          "ok": false
        },
        {
          "t": "Keep to the left side of the road",
          "ok": false
        },
        {
          "t": "Keep to the right side of the road",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Le conducteur qui s’apprête à prendre une autre route à sa droite doit:",
      "opts": [
        {
          "t": "Prendre modérément sa gauche sans dépasser le milieu de la route",
          "ok": false
        },
        {
          "t": "Rester du côté gauche de la route",
          "ok": false
        },
        {
          "t": "Rester du côté droit de la route",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 249,
    "cat": "Safety",
    "ar": {
      "q": "على السائق الذي يتأهب لترك طريق من أجل سلوك طريق آخر واقع على يساره أن:",
      "opts": [
        {
          "t": "يبقى في خط الوسط دون أن يميل لا يميناً ولا يساراً",
          "ok": false
        },
        {
          "t": "يميل إلى يمينه دون أن يتعدى محور الطريق",
          "ok": false
        },
        {
          "t": "يميل إلى اليسار دون أن يتعدى محور الطريق",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "A driver who is about to leave the road he is on to another road on the left should:",
      "opts": [
        {
          "t": "Keep to the middle, without tilting left or right",
          "ok": false
        },
        {
          "t": "Tilt a little to the right but remain on the road",
          "ok": false
        },
        {
          "t": "Tilt a little to the left but remain on the road",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Le conducteur qui s’apprête à prendre une autre route à sa gauche doit:",
      "opts": [
        {
          "t": "Rester au milieu de la route sans dévier ni à gauche ni à droite",
          "ok": false
        },
        {
          "t": "Prendre modérément sa droite sans dépasser le milieu de la route",
          "ok": false
        },
        {
          "t": "Prendre modérément sa gauche sans dépasser le milieu de la route",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 250,
    "cat": "Safety",
    "ar": {
      "q": "على السائق الذي يتأهب لترك طريق من أجل سلوك طريق آخر أن:",
      "opts": [
        {
          "t": "يميل إلى اليمين ببطء",
          "ok": false
        },
        {
          "t": "يقوم بالالتفاف اللازم بسرعة فائقة كي لا يسبب الإزعاج للآخرين",
          "ok": false
        },
        {
          "t": "يقوم بالالتفاف اللازم بسرعة معتدلة بعد أن يتأكد من إمكان إجراء ذلك دون أي خطر أو إزعاج للآخرين",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "When the driver is about to leave on road and get on another one, the driver should:",
      "opts": [
        {
          "t": "Make the turn with moderate speed, after having checked that it is possible to do so without inconveniencing or putting others at risk",
          "ok": true
        },
        {
          "t": "Tilt slowly to the right",
          "ok": false
        },
        {
          "t": "Make the appropriate turn with utmost speed so as not to inconvenience others",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Le conducteur qui s’apprête à prendre une autre route doit:",
      "opts": [
        {
          "t": "Tourner à vitesse modérée après avoir vérifié qu’il ne dérange pas les autres ni ne les met en danger",
          "ok": true
        },
        {
          "t": "Prendre la droite lentement",
          "ok": false
        },
        {
          "t": "Tourner très rapidement pour ne pas déranger les autres",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 251,
    "cat": "Safety",
    "ar": {
      "q": "من الأفضل المحافظة على \"مسافة أمان\":",
      "opts": [
        {
          "t": "فقط من جهتي اليمين واليسار",
          "ok": false
        },
        {
          "t": "فقط من جهتي الأمام والخلف",
          "ok": false
        },
        {
          "t": "على كل جوانب المركبة",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "It is best to keep a \"safe Distance\":",
      "opts": [
        {
          "t": "From all sides of the vehicle",
          "ok": true
        },
        {
          "t": "From the left and the right sides only",
          "ok": false
        },
        {
          "t": "From the front and the end sides only",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Il est préférable de garder une distance de sécurité:",
      "opts": [
        {
          "t": "De tous les côtés du véhicule",
          "ok": true
        },
        {
          "t": "À gauche et à droite du véhicule seulement",
          "ok": false
        },
        {
          "t": "Devant et derrière le véhicule seulement",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 252,
    "cat": "Safety",
    "ar": {
      "q": "السماح بوجود \"مسافة أمان\" مهم لأنه:",
      "opts": [
        {
          "t": "يعطي فسحة لدخول سيارة أخرى",
          "ok": false
        },
        {
          "t": "يمنع الالتهاء بالمركبات الأخرى",
          "ok": false
        },
        {
          "t": "يعطي وقت لردة الفعل والتفاعل مع مجريات السير",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "It is important to allow a \"safe distance\" because",
      "opts": [
        {
          "t": "It gives other vehicles a chance to enter the lane",
          "ok": false
        },
        {
          "t": "It prevents distraction with other vehicles",
          "ok": false
        },
        {
          "t": "It gives drivers the time to react to what happens",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Il est important de garder une distance de sécurité, parce quelle:",
      "opts": [
        {
          "t": "Permet aux autres véhicules d’intégrer la circulation",
          "ok": false
        },
        {
          "t": "Empêche le conducteur de se distraire",
          "ok": false
        },
        {
          "t": "Donne un espace pour réagir",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 253,
    "cat": "Safety",
    "ar": {
      "q": "الضوء الأخضر المستمر على التقاطع يعني أنه:",
      "opts": [
        {
          "t": "يجب عليك التوقف والتأكد من السير المقابل قبل متابعة السير",
          "ok": false
        },
        {
          "t": "لا تستطيع المرور إلى اليمين",
          "ok": false
        },
        {
          "t": "يمكنك عبور التقاطع إذا كان ذلك ممكناً",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "A solid green light at the intersection means:",
      "opts": [
        {
          "t": "You should stop and check traffic in the other direction before you carry on",
          "ok": false
        },
        {
          "t": "You cannot turn right",
          "ok": false
        },
        {
          "t": "You can cross the intersection if it is possible",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Un feu vert continu sur l’intersection signifie:",
      "opts": [
        {
          "t": "qu’il faut s’arrêter et vérifier que la route est libre avant de continuer",
          "ok": false
        },
        {
          "t": "qu’il est impossible de tourner vers la droite",
          "ok": false
        },
        {
          "t": "qu’il est possible de franchir l’intersection si il n’y a pas d’empêchement",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 254,
    "cat": "Safety",
    "ar": {
      "q": "الضوء الأصفر المتقطع يعني:",
      "opts": [
        {
          "t": "خفف السرعة وتابع السير بحذر",
          "ok": true
        },
        {
          "t": "تابع السير إذا كانت الطريق خالية",
          "ok": false
        },
        {
          "t": "توقف ثم تابع السير عند خلو الطريق",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "A flashing yellow light means:",
      "opts": [
        {
          "t": "You can carry on if the road is clear",
          "ok": false
        },
        {
          "t": "You should stop and carry on only when the road is clear",
          "ok": false
        },
        {
          "t": "Reduce your speed and carry on cautiously",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Un feu jaune discontinu signifie:",
      "opts": [
        {
          "t": "qu’il est possible d’avancer si la route est libre",
          "ok": false
        },
        {
          "t": "qu’il faut s’arrêter et vérifier que la route est libre avant de continuer",
          "ok": false
        },
        {
          "t": "qu’il faut ralentir et avancer prudemment",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 255,
    "cat": "Safety",
    "ar": {
      "q": "الضوء الأصفر على تقاطع يعني:",
      "opts": [
        {
          "t": "قف",
          "ok": false
        },
        {
          "t": "انطلق",
          "ok": false
        },
        {
          "t": "خفف السرعة واستعد للتوقف",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "A yellow light on the intersection means:",
      "opts": [
        {
          "t": "Stop",
          "ok": false
        },
        {
          "t": "Go ahead",
          "ok": false
        },
        {
          "t": "Reduce your speed and be ready to stop",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Un feu jaune sur l’intersection signifie qu il faut:",
      "opts": [
        {
          "t": "S’arrêter",
          "ok": false
        },
        {
          "t": "Démarrer",
          "ok": false
        },
        {
          "t": "Ralentir et se préparer à s’arrêter",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 256,
    "cat": "Law",
    "ar": {
      "q": "إذا انفجر دولاب خلال السير:",
      "opts": [
        {
          "t": "اترك حرية الحركة للمقود",
          "ok": false
        },
        {
          "t": "أحرر دواسة الوقود لتخفيف سرعة السيارة وأقوم بتثبيت المقود وأوقفها خارج الطريق",
          "ok": true
        },
        {
          "t": "أخفض سرعة السيارة باستعمال المكابح وأوقفها خارج الطريق",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "If you have a flat tyre while you’re traveling:",
      "opts": [
        {
          "t": "Press on the brakes to slow down, and pull off the road",
          "ok": false
        },
        {
          "t": "Release the accelerator to allow the vehicle to slow down, keep the steering wheel straight, and pull off the road",
          "ok": true
        },
        {
          "t": "Let the steering wheel take the reigns",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Lorsqu’un pneu éclate sur la route, il faut:",
      "opts": [
        {
          "t": "Appuyer sur la pédale de frein pour ralentir, et se dégager de la route",
          "ok": false
        },
        {
          "t": "Enlever le pieds délicatement de la pédale d’accélérateur pour permettre au véhicule de ralentir, retenir le volant des deux mains, et se dégager de la route",
          "ok": true
        },
        {
          "t": "Abandonner le volant",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 257,
    "cat": "Law",
    "ar": {
      "q": "إذا أزعجتك أنوار السيارة القادمة من الجهة المقابلة عليك النظر إلى:",
      "opts": [
        {
          "t": "الجانب الأيسر من الطريق",
          "ok": false
        },
        {
          "t": "الأسفل وإلى الجانب الأيمن من الطريق",
          "ok": true
        },
        {
          "t": "وسط الطريق",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "If the lights of the vehicle traveling on the opposite direction are bothering you, you should:",
      "opts": [
        {
          "t": "Look towards the middle of the road",
          "ok": false
        },
        {
          "t": "Look towards the left side of the road",
          "ok": false
        },
        {
          "t": "Look down, and towards the right side of the road",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Si les feux du véhicule d’en face dérangent le conducteur, le conducteur doit tourner son regard vers:",
      "opts": [
        {
          "t": "Le milieu de la route",
          "ok": false
        },
        {
          "t": "Le côté gauche de la route",
          "ok": false
        },
        {
          "t": "Le bas et du côté droit de la route",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 259,
    "cat": "Safety",
    "ar": {
      "q": "إذا دخلت طريق سريع عليك:",
      "opts": [
        {
          "t": "تخفيف السرعة",
          "ok": false
        },
        {
          "t": "أن تقود بسرعة أقل من السرعة المحددة",
          "ok": false
        },
        {
          "t": "تقود بسرعة السير الذي على الطريق السريع",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "When you enter a highway, you should:",
      "opts": [
        {
          "t": "Slow down",
          "ok": false
        },
        {
          "t": "Drive below the speed limit",
          "ok": false
        },
        {
          "t": "Drive within the highway traffic speed",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Après avoir pris l’autoroute, le conducteur doit:",
      "opts": [
        {
          "t": "Ralentir",
          "ok": false
        },
        {
          "t": "Circuler à une vitesse inférieure à la vitesse indiquée",
          "ok": false
        },
        {
          "t": "Circuler à une vitesse proche de celle de la circulation sur cette autoroute",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 260,
    "cat": "Safety",
    "ar": {
      "q": "إذا كان المسلك محدد بخط متقطع محاذ لخط متواصل:",
      "opts": [
        {
          "t": "يسمح للسائق اجتياز الخط المتقاطع إذا كان إلى يساره مباشرة",
          "ok": false
        },
        {
          "t": "يحظر على السائق: اجتياز الخط المتواصل فيما إذا كان إلى يمينه مباشرة",
          "ok": false
        },
        {
          "t": "يحظر على السائق: اجتياز الخط المتواصل فيما إذا كان إلى يساره مباشرة",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "If the road is marked with one solid line and one broken line:",
      "opts": [
        {
          "t": "The driver may change lanes if the broken line is to the left",
          "ok": false
        },
        {
          "t": "The driver may not change lanes if the broken line is to the right",
          "ok": false
        },
        {
          "t": "The driver may not change lanes if the broken line is to the left",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Si la voie est délimitée par deux lignes adjacentes, l’une continue et l’autre discontinue:",
      "opts": [
        {
          "t": "Il est permis au conducteur de franchir la ligne discontinue si cette ligne est directement à sa gauche",
          "ok": false
        },
        {
          "t": "Il n’est pas permis au conducteur de franchir la ligne continue si cette ligne est directement à sa gauche",
          "ok": false
        },
        {
          "t": "Il n’est pas permis au conducteur de franchir la ligne discontinue si cette ligne est directement à sa gauche",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 261,
    "cat": "Safety",
    "ar": {
      "q": "إذا لاحقتك مركبة وأنت على الجهة اليسرى من الطريق السريع عليك:",
      "opts": [
        {
          "t": "زيادة السرعة",
          "ok": false
        },
        {
          "t": "ضرب قدمك بتقطع على الكابح لجعلها تبتعد",
          "ok": false
        },
        {
          "t": "الاتجاه بمركبتك إلى المسرب اليمين معدلاً سرعتك إلى السرعة على هذا المسرب",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "If a vehicle is pressing behind you, and you are on the left lane on a freeway, you should:",
      "opts": [
        {
          "t": "Speed up",
          "ok": false
        },
        {
          "t": "Press the brakes intermittently to drive the other vehicle to move away",
          "ok": false
        },
        {
          "t": "Move to the right lane, and adjust your speed to the traffic speed on that lane",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Si le conducteur derrière toi est pressé alors que tu es sur la voie gauche d’une autoroute, tu dois:",
      "opts": [
        {
          "t": "Accélérer",
          "ok": false
        },
        {
          "t": "Appuyer sur la pédale de frein de façon intermittente pour qu’il se dégage",
          "ok": false
        },
        {
          "t": "Prendre la voie de droite en ajustant la vitesse de ta voiture pour qu’elle corresponde au rythme de la circulation sur cette voie",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 262,
    "cat": "Law",
    "ar": {
      "q": "إذا لم يعمل الكابح خلال السير عليك:",
      "opts": [
        {
          "t": "توقيف المحرك عن الدوران",
          "ok": false
        },
        {
          "t": "الاتجاه مباشرة إلى مرآب التصليح",
          "ok": false
        },
        {
          "t": "بسرعة ضرب الكابح بتردد عالي",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "If your brakes stops working while you are on the road, you should:",
      "opts": [
        {
          "t": "Turn off the engine",
          "ok": false
        },
        {
          "t": "Head directly to a repair shop",
          "ok": false
        },
        {
          "t": "Quickly press on the brakes with high frequency",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Quand les freins ne fonctionnent plus alors que le conducteur est sur la route, le conducteur doit:",
      "opts": [
        {
          "t": "Arrêter le moteur",
          "ok": false
        },
        {
          "t": "Se diriger immédiatement vers le garage",
          "ok": false
        },
        {
          "t": "Appuyer répétitivement sur la pédale de frein",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 263,
    "cat": "Law",
    "ar": {
      "q": "في حال سوء الأحوال الجوية:",
      "opts": [
        {
          "t": "أتقيد بالسرعة القصوى وإضاءة المصابيح",
          "ok": false
        },
        {
          "t": "أتقيد بالسرعة القصوى",
          "ok": false
        },
        {
          "t": "القيادة دون السرعة القصوى وبحسب ظروف الطريق",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "In case of bad weather, the driver should:",
      "opts": [
        {
          "t": "Drive at the upper speed limit",
          "ok": false
        },
        {
          "t": "Drive below the upper speed limit so as to accommodate road conditions",
          "ok": true
        },
        {
          "t": "Drive at the upper speed limit and turn on the lights",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Quand il fait mauvais temps, le conducteur doit:",
      "opts": [
        {
          "t": "Rouler à la vitesse maximale",
          "ok": false
        },
        {
          "t": "Rouler en dessous de la vitesse maximale, selon les conditions de la route",
          "ok": true
        },
        {
          "t": "Rouler à la vitesse maximale et allumer les feux",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 264,
    "cat": "Law",
    "ar": {
      "q": "تحتاج مسافة توقف إضافية عند السير:",
      "opts": [
        {
          "t": "على طرقات رطبة",
          "ok": true
        },
        {
          "t": "خلف سيارات أخرى",
          "ok": false
        },
        {
          "t": "على طرقات جافة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "The driver needs a bigger \"safe distance\":",
      "opts": [
        {
          "t": "On wet roads",
          "ok": true
        },
        {
          "t": "Where there are other cars in front",
          "ok": false
        },
        {
          "t": "On dry roads",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Le conducteur doit maintenir un espace de sécurité plus grand quand il roule:",
      "opts": [
        {
          "t": "Sur une route humide",
          "ok": true
        },
        {
          "t": "Derrière d’autres véhicules",
          "ok": false
        },
        {
          "t": "Sur une route sèche",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 265,
    "cat": "Safety",
    "ar": {
      "q": "تخصص الأرصفة، عند وجودها:",
      "opts": [
        {
          "t": "لوضع أي شيئ يعيق سير المنتفعين",
          "ok": false
        },
        {
          "t": "لإيقاف السيارة في حال السماح بذلك",
          "ok": false
        },
        {
          "t": "للمشاة وعربات الأولاد والمرضى والمقعدين المدفوعين بالأيدي",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "Pavements are intended:",
      "opts": [
        {
          "t": "To be used by pedestrians, children trolleys, by the sick and the disabled",
          "ok": true
        },
        {
          "t": "To put away anything that obstructs the use of the road",
          "ok": false
        },
        {
          "t": "To park vehicles, when parking is allowed",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "La chaussée sert à:",
      "opts": [
        {
          "t": "La circulation des piétons, poussettes, personnes malades et handicapées",
          "ok": true
        },
        {
          "t": "Ranger de côté toute chose qui empêche la circulation sur la route",
          "ok": false
        },
        {
          "t": "Stationner le véhicule là où c’est permis",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 266,
    "cat": "Safety",
    "ar": {
      "q": "تشير أنوار المكابح الخلفية إلى باقي السائقين إلى أنك:",
      "opts": [
        {
          "t": "تدخل في منعطف",
          "ok": false
        },
        {
          "t": "تبدل المسرب",
          "ok": false
        },
        {
          "t": "تخفف السرعة أو تتوقف",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "Rear brake lights alert other drivers that you are:",
      "opts": [
        {
          "t": "Entering a bend",
          "ok": false
        },
        {
          "t": "Changing lanes",
          "ok": false
        },
        {
          "t": "Slowing down or stopping",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Les feux stop arrière servent à indiquer aux autres conducteurs que tu:",
      "opts": [
        {
          "t": "prends un virage",
          "ok": false
        },
        {
          "t": "changes de voie",
          "ok": false
        },
        {
          "t": "Ralentis ou tu t’arrêtes",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 267,
    "cat": "Safety",
    "ar": {
      "q": "على تقاطع أربعة اتجاهات، المركبة التي تمر أولاً هي:",
      "opts": [
        {
          "t": "المركبة التي تصل اولاً",
          "ok": false
        },
        {
          "t": "المركبة التي تتجه إلى اليمين",
          "ok": false
        },
        {
          "t": "المركبة التي وصلت أولاً ودخلت التقاطع",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "On a four-way intersection, the vehicle that goes first is:",
      "opts": [
        {
          "t": "The vehicle that arrived first and already entered the intersection",
          "ok": true
        },
        {
          "t": "The vehicle that is turning right",
          "ok": false
        },
        {
          "t": "The vehicle that arrived first",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Sur une intersection à quatre sens, la priorité revient au véhicule qui:",
      "opts": [
        {
          "t": "Arrive le premier et qui est déjà entré dans l’intersection",
          "ok": true
        },
        {
          "t": "Tourne vers la droite",
          "ok": false
        },
        {
          "t": "Arrive le premier",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 268,
    "cat": "Safety",
    "ar": {
      "q": "عليك التوقف عند رؤية:",
      "opts": [
        {
          "t": "ضوء أصفر مستمر",
          "ok": false
        },
        {
          "t": "ضوء أصفر متقطع",
          "ok": false
        },
        {
          "t": "ضوء أحمر متقطع",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "You should stop when you see:",
      "opts": [
        {
          "t": "A flashing yellow light",
          "ok": false
        },
        {
          "t": "A flashing red light",
          "ok": true
        },
        {
          "t": "A solid yellow light",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Le conducteur doit s’arrêter au feu:",
      "opts": [
        {
          "t": "Jaune clignotant",
          "ok": false
        },
        {
          "t": "Rouge clignotant",
          "ok": true
        },
        {
          "t": "Jaune continu",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 269,
    "cat": "Safety",
    "ar": {
      "q": "عند استعمال الطريق مع شاحنة من المفيد التذكر بأن الشاحنات:",
      "opts": [
        {
          "t": "بحاجة لشعاع دائرة أقصر لتتمكن من الالتفاف",
          "ok": false
        },
        {
          "t": "تأخذ مسافة أطول من السيارات للتوقف",
          "ok": true
        },
        {
          "t": "يلزمها وقت أقل للتجاوز على منحدر",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "When you are sharing the road with a truck, it would be good to remember that trucks:",
      "opts": [
        {
          "t": "Require a smaller turning radius",
          "ok": false
        },
        {
          "t": "Require less time to overtake in descents",
          "ok": false
        },
        {
          "t": "Need a bigger safe distance with other vehicles to be able to stop",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Lorsque le conducteur partage la route avec un camion, il est bon de se rappeler que les camions:",
      "opts": [
        {
          "t": "Ont besoin d’un rayon plus petit pour tourner",
          "ok": false
        },
        {
          "t": "Ont besoin de moins de temps pour dépasser sur une descente",
          "ok": false
        },
        {
          "t": "Ont besoin d’un espace plus grand pour stationner",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 270,
    "cat": "Law",
    "ar": {
      "q": "عند الالتفاف إلى اليمين على الضوء الأخضر عليك:",
      "opts": [
        {
          "t": "تخفيف السرعة بسبب الالتفاف",
          "ok": false
        },
        {
          "t": "متابعة السير بالمسرب نفسه",
          "ok": false
        },
        {
          "t": "إفساح الطريق للمشاة",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "When turning right at the green light, you should:",
      "opts": [
        {
          "t": "Slow down to be able to make the turn",
          "ok": false
        },
        {
          "t": "Carry on on the same lane",
          "ok": false
        },
        {
          "t": "Give way to pedestrians",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "En tournant à droite au feu vert, le conducteur doit:",
      "opts": [
        {
          "t": "Ralentir pour tourner",
          "ok": false
        },
        {
          "t": "Continuer sur la même voie",
          "ok": false
        },
        {
          "t": "Céder le passage aux piétons",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 271,
    "cat": "Safety",
    "ar": {
      "q": "يمكن التمنع عن الخضوع لفحص الكحول أو المخدرات:",
      "opts": [
        {
          "t": "ولا في أي حال من الأحوال",
          "ok": true
        },
        {
          "t": "في الحالات الطارئة",
          "ok": false
        },
        {
          "t": "في حال كان السائق دون سن 21",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "You can refrain from taking the drug or alcohol test:",
      "opts": [
        {
          "t": "In emergency cases",
          "ok": false
        },
        {
          "t": "If you are under 21",
          "ok": false
        },
        {
          "t": "No, you cannot in any case it may be",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Le conducteur a le droit de refuser de se soumettre au test de dépistage d’alcool ou de drogues:",
      "opts": [
        {
          "t": "Dans les cas d’urgence",
          "ok": false
        },
        {
          "t": "S’il a moins de 21 ans",
          "ok": false
        },
        {
          "t": "Il n’a pas le droit de refuser le test en aucun cas",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 272,
    "cat": "Safety",
    "ar": {
      "q": "عند السير في الضباب عليك أن تستعمل:",
      "opts": [
        {
          "t": "أنوار الضباب و/أو أنوار الطريق (الضوء العالي)",
          "ok": false
        },
        {
          "t": "أنوار الطريق (الضوء العالي)",
          "ok": false
        },
        {
          "t": "أنوار الضباب و/أو أنوار التلاقي (الضوء الواطي)",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "When driving in the fog, you should turn on the:",
      "opts": [
        {
          "t": "Hazard lights, and/or high beam",
          "ok": false
        },
        {
          "t": "High beam",
          "ok": false
        },
        {
          "t": "Hazard lights, and/or low beam",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "En cas de brouillard, le conducteur doit utiliser:",
      "opts": [
        {
          "t": "Les feux de brouillard et/ ou les feux de route",
          "ok": false
        },
        {
          "t": "Les feux de route",
          "ok": false
        },
        {
          "t": "Les feux de brouillard et/ ou les feux de croisement",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 273,
    "cat": "Safety",
    "ar": {
      "q": "عند القيام بمناورة التجاوز على طريق سريع متعدد المسارب:",
      "opts": [
        {
          "t": "لا حاجة لتشغيل الإشارات",
          "ok": false
        },
        {
          "t": "راقب السير المقابل",
          "ok": false
        },
        {
          "t": "تأكد من وجود فسحة كافية على المسرب الذي ستتجاوز عليه",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "When overtaking on a multiple- lane highway:",
      "opts": [
        {
          "t": "Make sure there is enough gap in the lane you want to move to",
          "ok": true
        },
        {
          "t": "No need to give a signal",
          "ok": false
        },
        {
          "t": "Keep your eyes on the parallel lane",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "En effectuant un dépassement sur une autoroute à voies multiples, le conducteur:",
      "opts": [
        {
          "t": "Doit vérifier qu’il y a un espace suffisant sur la voie qu’il voudrait joindre",
          "ok": true
        },
        {
          "t": "N’est pas obligé de donner un signal",
          "ok": false
        },
        {
          "t": "Doit jeter un regard sur les véhicules circulant dans l’autre sens",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 274,
    "cat": "Safety",
    "ar": {
      "q": "عند دخول منعطف عليك أن:",
      "opts": [
        {
          "t": "تزيد من سرعة مركبتك",
          "ok": false
        },
        {
          "t": "تخفض من سرعة مركبتك",
          "ok": true
        },
        {
          "t": "تحافظ على سرعة مركبتك",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "When you are taking a curve:",
      "opts": [
        {
          "t": "Maintain the speed of your vehicle",
          "ok": false
        },
        {
          "t": "Increase the speed of your vehicle",
          "ok": false
        },
        {
          "t": "Decrease the speed of your vehicle",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "En effectuant un virage, le conducteur doit:",
      "opts": [
        {
          "t": "Maintenir sa vitesse",
          "ok": false
        },
        {
          "t": "Accélérer",
          "ok": false
        },
        {
          "t": "Ralentir",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 275,
    "cat": "Safety",
    "ar": {
      "q": "عند تعطل الإشارات الضوئية عليك:",
      "opts": [
        {
          "t": "إعطاء الأفضلية للسائق على اليسار",
          "ok": false
        },
        {
          "t": "التوقف بانتظار وصول شرطة السير",
          "ok": false
        },
        {
          "t": "التصرف كأنك على تقاطع من دون إشارات ضوئية",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "If the traffic lights are not working:",
      "opts": [
        {
          "t": "Give the right of way to the driver on the left",
          "ok": false
        },
        {
          "t": "Stop and wait until the police gets to the intersection",
          "ok": false
        },
        {
          "t": "Act as if you are at an intersection without traffic lights",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Quand les feux tricolores sont en panne, le conducteur doit:",
      "opts": [
        {
          "t": "Donner la priorité au conducteur qui se trouve à gauche",
          "ok": false
        },
        {
          "t": "S’arrêter et attendre la police routière",
          "ok": false
        },
        {
          "t": "Agir comme s’il était sur une intersection sans feux",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 276,
    "cat": "Safety",
    "ar": {
      "q": "عندما تقوم شاحنة بمناورة التجاوز لمركبتك عليك:",
      "opts": [
        {
          "t": "تغيير المسرب",
          "ok": false
        },
        {
          "t": "زيادة السرعة",
          "ok": false
        },
        {
          "t": "تثبيت أو تخفيف السرعة",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "When a truck is trying to overtake your vehicle:",
      "opts": [
        {
          "t": "Change lanes",
          "ok": false
        },
        {
          "t": "Increase your speed",
          "ok": false
        },
        {
          "t": "Maintain or decrease your speed",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Un camion essaie de dépasser ton véhicule, tu dois:",
      "opts": [
        {
          "t": "Changer de voie",
          "ok": false
        },
        {
          "t": "Accélérer",
          "ok": false
        },
        {
          "t": "Maintenir ta vitesse ou ralentir",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 277,
    "cat": "Safety",
    "ar": {
      "q": "في حال السير خلف دراجة نارية عليك:",
      "opts": [
        {
          "t": "السماح للدراجة باستخدام نصف المسرب",
          "ok": false
        },
        {
          "t": "تجاوز الدراجة على ذات المسرب",
          "ok": false
        },
        {
          "t": "السماح لها باستخدام المسرب كاملاً",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "if you are moving behind a motorcycle, you should:",
      "opts": [
        {
          "t": "Allow the motorcycle to use half the lane",
          "ok": false
        },
        {
          "t": "Overtake the motorbike on the same lane",
          "ok": false
        },
        {
          "t": "Allow the motorbike to use the entire width of the lane",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Tu roules derrière une une motocyclette, tu dois:",
      "opts": [
        {
          "t": "Permettre à la motocyclette de circuler sur la moitié de la voie",
          "ok": false
        },
        {
          "t": "Dépasser la motocyclette sur la voie même",
          "ok": false
        },
        {
          "t": "Permettre à la motocyclette de circuler sur toute la largeur de la voie",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 278,
    "cat": "Safety",
    "ar": {
      "q": "في حال اقتراب سائقين اثنين من تقاطع طرقات وهما قادمان من طريقين مختلفين:",
      "opts": [
        {
          "t": "يمر كل في طريقه دون إعطاء أفضلية مرور لأحد",
          "ok": false
        },
        {
          "t": "وجب على السائق القادم من اليسار أن يفسح المجال لمرور السائق الآخر",
          "ok": true
        },
        {
          "t": "وجب على السائق القادم من اليمين أن يفسح المجال لمرور السائق الآخر",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "If two drivers are approaching an intersection from opposite directions",
      "opts": [
        {
          "t": "Each will go on his way without giving priority to the other",
          "ok": false
        },
        {
          "t": "The driver coming from the left should give the right of way to the other driver",
          "ok": true
        },
        {
          "t": "The driver coming from the right should give the right of way to the other driver",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Deux conducteurs venant de deux sens différents s’approchent d’une intersection:",
      "opts": [
        {
          "t": "Chacun passe sans céder la priorité à l’autre conducteur",
          "ok": false
        },
        {
          "t": "Le conducteur venant de la gauche doit céder le passage à l’autre conducteur",
          "ok": true
        },
        {
          "t": "Le conducteur venant de la droite doit céder le passage à l’autre conducteur",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 279,
    "cat": "Safety",
    "ar": {
      "q": "قبل تجاوز مركبة أخرى، دخول في منعطف، أو التجاوز عليك:",
      "opts": [
        {
          "t": "تخفيف السرعة، تشغيل الإشارة قبل فترة زمنية كافية لتنبيه باقي مستخدمي الطريق والتأكد من المرايا والالتفات إلى البقع المعمية",
          "ok": true
        },
        {
          "t": "تخفيف السرعة، تشغيل إشارات التنبيه لتحذير السائقين، والتأكد من المرايا",
          "ok": false
        },
        {
          "t": "تخفيف السرعة وتشغيل الإشارة عند بدء تغير المسرب",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Before overtaking, entering a curve, or being overtaken, you should",
      "opts": [
        {
          "t": "Reduce your speed, give a signal to other drivers, and check the mirrors",
          "ok": false
        },
        {
          "t": "Reduce your speed, give a signal as you take the other lane",
          "ok": false
        },
        {
          "t": "Slow down, give enough signal to other road users, and check the mirrors and the blind spots",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Avant de dépasser, d’être dépassé, ou d’effectuer un virage, le conducteur doit:",
      "opts": [
        {
          "t": "Ralentir, activer les clignotants pour avertir les autres conducteurs, et vérifier les miroirs",
          "ok": false
        },
        {
          "t": "Ralentir et activer le clignotant au moment du virage",
          "ok": false
        },
        {
          "t": "Ralentir, activer le clignotant bien en avance pour avertir les autres usagers de la route, vérifier les miroirs et les angles morts",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 280,
    "cat": "Safety",
    "ar": {
      "q": "لا يجوز للسائق في حال التجاوزات العادية",
      "opts": [
        {
          "t": "أن يستعمل المسرب الأيسر من الطريق",
          "ok": true
        },
        {
          "t": "أن يستعمل المسرب الأيمن إلى الطريق",
          "ok": false
        },
        {
          "t": "أن يضايق السائرين إلى يمينه",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "When overtaking, the driver should:",
      "opts": [
        {
          "t": "Use the left side of the road",
          "ok": true
        },
        {
          "t": "Inconvenience drivers traveling on his right",
          "ok": false
        },
        {
          "t": "Use the right side of the road",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Il est interdit au conducteur qui effectue un dépassement",
      "opts": [
        {
          "t": "d’utiliser la voie de gauche",
          "ok": true
        },
        {
          "t": "de déranger les conducteurs à sa droite",
          "ok": false
        },
        {
          "t": "d’utiliser la voie de droite",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 281,
    "cat": "Safety",
    "ar": {
      "q": "لمن تعود أفضلية المرور في حال التفاف المركبة ومرور أحد المشاة دون وجود إشارة ضوئية؟",
      "opts": [
        {
          "t": "الذي يمر بسرعة أكبر الذي وصل اولاً",
          "ok": false
        },
        {
          "t": "السيارة",
          "ok": false
        },
        {
          "t": "المشاة",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "When a vehicle is turning and a pedestrian is crossing the street, and there is no traffic light, who has the right of way?",
      "opts": [
        {
          "t": "The pedestrian",
          "ok": true
        },
        {
          "t": "Whomever goes faster and reachs first",
          "ok": false
        },
        {
          "t": "The vehicle",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "En l’absence d’un feu de signalisation, si un véhicule prend un virage alors qu’un piéton voudrait franchir la route, à qui revient la priorité?",
      "opts": [
        {
          "t": "Au piéton",
          "ok": true
        },
        {
          "t": "À celui qui a la plus grande vitesse",
          "ok": false
        },
        {
          "t": "Au véhicule",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 282,
    "cat": "Law",
    "ar": {
      "q": "يتكون الجليد بسرعة أكبر على الطرق:",
      "opts": [
        {
          "t": "المسطحة",
          "ok": false
        },
        {
          "t": "التي سطحها متعرج وفيه تجاويف",
          "ok": false
        },
        {
          "t": "التي يقع عليها ظل",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "Ice forms quickly on roads that:",
      "opts": [
        {
          "t": "Are plane",
          "ok": false
        },
        {
          "t": "Have an uneven surface, with lots of bends",
          "ok": false
        },
        {
          "t": "Are shaded",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Le gel se forme plus rapidement sur les routes:",
      "opts": [
        {
          "t": "Planes",
          "ok": false
        },
        {
          "t": "Sinueuses",
          "ok": false
        },
        {
          "t": "Qui sont dans l’ombre",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 283,
    "cat": "Safety",
    "ar": {
      "q": "يحظر على سائق المركبة:",
      "opts": [
        {
          "t": "يسير بغير الاتجاه المحدد",
          "ok": true
        },
        {
          "t": "يبقى يقظاً ومسيطراً على سيارته بشكل يمكنه من إجراء جميع العمليات والمناورات المتوجبة",
          "ok": false
        },
        {
          "t": "يتأكد من إجراء التجاوز دون خطر",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Drivers are strictly prohibited to:",
      "opts": [
        {
          "t": "Check there is no danger before overtaking",
          "ok": false
        },
        {
          "t": "Stay awake and in control of their vehicles",
          "ok": false
        },
        {
          "t": "Travel in other than the designated direction",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Il est interdit au conducteur de:",
      "opts": [
        {
          "t": "Vérifier qu’il peut effectuer le dépassement sans aucun danger",
          "ok": false
        },
        {
          "t": "Rester éveillé et en contrôle de son véhicule",
          "ok": false
        },
        {
          "t": "Circuler dans une direction autre que la direction indiquée",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 284,
    "cat": "Safety",
    "ar": {
      "q": "يحظر على سائق المركبة:",
      "opts": [
        {
          "t": "السير على الجانب الأيمن من الطريق",
          "ok": false
        },
        {
          "t": "غسل المركبات على الطريق العام",
          "ok": true
        },
        {
          "t": "أن يتأكد من إجراء مناورة التجاوز دون خطر",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Drivers are strictly prohibited to:",
      "opts": [
        {
          "t": "Wash their vehicles on the highway",
          "ok": true
        },
        {
          "t": "Check there is no danger before overtaking",
          "ok": false
        },
        {
          "t": "Travel on the right side of the road",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Il est interdit au conducteur de:",
      "opts": [
        {
          "t": "Laver les véhicules sur la route",
          "ok": true
        },
        {
          "t": "Vérifier qu’il peut effectuer le dépassement sans aucun danger",
          "ok": false
        },
        {
          "t": "Circuler sur le côté droit de la route",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 285,
    "cat": "Safety",
    "ar": {
      "q": "يحظر على سائق المركبة:",
      "opts": [
        {
          "t": "أن يسير بالاتجاه المحدد",
          "ok": false
        },
        {
          "t": "يجري المناورة عكس الاتجاه في وسط الطريق العام",
          "ok": true
        },
        {
          "t": "أن يتأكد من إجراء مناورة التجاوز دون خطر",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Drivers are strictly prohibited to:",
      "opts": [
        {
          "t": "Travel in the designated direction",
          "ok": false
        },
        {
          "t": "Make a U-turn on the high way",
          "ok": true
        },
        {
          "t": "Check there is no danger before overtaking",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Il est interdit au conducteur de:",
      "opts": [
        {
          "t": "Circuler dans la direction indiquée",
          "ok": false
        },
        {
          "t": "Effectuer un demi tour au milieu de la route",
          "ok": true
        },
        {
          "t": "Vérifier qu’il peut effectuer le dépassement sans aucun danger",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 286,
    "cat": "Safety",
    "ar": {
      "q": "يفترض المنطق السليم أن:",
      "opts": [
        {
          "t": "لا تتجاوز السرعة القصوى 80 كلم بالساعة",
          "ok": false
        },
        {
          "t": "لا تسرع أكثر من السرعة المحددة",
          "ok": false
        },
        {
          "t": "لا تسرع أكثر من السرعة الآمنة لحالة الطريق",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "Common logic dictates that you should not:",
      "opts": [
        {
          "t": "Go beyond the upper speed limit of 80 km/hour",
          "ok": false
        },
        {
          "t": "Go beyond the indicated speed limit",
          "ok": false
        },
        {
          "t": "Go faster than what is appropriate to the road you are traveling on",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Logiquement, le conducteur ne dois pas:",
      "opts": [
        {
          "t": "Rouler au delà de la vitesse maximale de 80 km/heure",
          "ok": false
        },
        {
          "t": "Rouler au delà de la vitesse maximale",
          "ok": false
        },
        {
          "t": "Rouler au delà de la vitesse de circulation des autres véhicules sur la route",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 287,
    "cat": "Safety",
    "ar": {
      "q": "يمكنك الخروج عن الطريق لتجاوز مركبة أخرى:",
      "opts": [
        {
          "t": "ولا في أي حال من الأحوال",
          "ok": true
        },
        {
          "t": "إذا كانت السيارة التي أمامك تتجه نحو اليسار",
          "ok": false
        },
        {
          "t": "إذا كان الطريق أو ممر المشاة يسع سيارتك",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "You can exit the road to overtake another vehicle",
      "opts": [
        {
          "t": "If the vehicle in front is turning left",
          "ok": false
        },
        {
          "t": "If the road or pedestrian lane can accommodate you vehicle",
          "ok": false
        },
        {
          "t": "No, you cannot in any case it may be",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Tu peux sortir de la route pour dépasser un autre véhicule:",
      "opts": [
        {
          "t": "Si le véhicule devant toi se dirige vers la gauche",
          "ok": false
        },
        {
          "t": "S’il y a assez de place pour ton véhicule sur la rue ou sur le passage piéton",
          "ok": false
        },
        {
          "t": "Ceci n’est pas permis en aucun cas",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 288,
    "cat": "Safety",
    "ar": {
      "q": "يمكنك متابعة السير بانتباه على الضوء الأصفر إذا كنت:",
      "opts": [
        {
          "t": "دخلت التقاطع",
          "ok": true
        },
        {
          "t": "خلف مركبة عندها الأفضلية (مثل إسعاف، دفاع مدني، إطفاء)",
          "ok": false
        },
        {
          "t": "تتجه نحو اليسار",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "You can carry on on a yellow light if you are:",
      "opts": [
        {
          "t": "Already in the intersection",
          "ok": true
        },
        {
          "t": "Behind a vehicle that has the right of way (ambulance, civil defence, firetruck)",
          "ok": false
        },
        {
          "t": "Turning right",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Le conducteur peut continuer à rouler avec prudence au feu jaune:",
      "opts": [
        {
          "t": "S’il est déjà entré dans l’intersection",
          "ok": true
        },
        {
          "t": "S’il est derrière un véhicule prioritaire (ambulance, camion pompier",
          "ok": false
        },
        {
          "t": "S’il se dirige vers la droite",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 289,
    "cat": "Safety",
    "ar": {
      "q": "يحظر على سائق المركبة:",
      "opts": [
        {
          "t": "السير على الجانب الأيمن من الطريق",
          "ok": false
        },
        {
          "t": "إصلاح المركبات على الطريق العام إلا في الضرورات القصوى",
          "ok": true
        },
        {
          "t": "أن يتأكد من إجراء مناورة التجاوز دون خطر",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Drivers are strictly prohibited to:",
      "opts": [
        {
          "t": "Check there is no danger before overtaking",
          "ok": false
        },
        {
          "t": "Repair vehicles on the freeway, except in extreme situations",
          "ok": true
        },
        {
          "t": "Travel on the right side of the road",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Il est interdit au conducteur de:",
      "opts": [
        {
          "t": "Vérifier qu’il peut effectuer le dépassement sans aucun danger",
          "ok": false
        },
        {
          "t": "Reparer les véhicules sur l’autoroute sauf dans le cas d’urgence extrême",
          "ok": true
        },
        {
          "t": "Circuler sur le côté droit de la route",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 290,
    "cat": "Safety",
    "ar": {
      "q": "على السائق أن يلتزم أقصى الجانب الأيمن من الطريق:",
      "opts": [
        {
          "t": "عندما يريد أن يتجاوز سائق آخر",
          "ok": false
        },
        {
          "t": "عندما تكون رؤية الطريق إلى الأمام كافية",
          "ok": false
        },
        {
          "t": "عندما تكون سرعة سيارته دون السرعة المعمول بها",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "The driver should keep to the extreme right:",
      "opts": [
        {
          "t": "When the driver is traveling below traffic speed",
          "ok": true
        },
        {
          "t": "When the driver wants to overtake another vehicle",
          "ok": false
        },
        {
          "t": "When the driver has enough visibility ahead",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Le conducteur doit prendre son extrême droite:",
      "opts": [
        {
          "t": "Quand il roule à une vitesse inférieure à la vitesse applicable sur cette route",
          "ok": true
        },
        {
          "t": "Quand il veut dépasser un autre véhicule",
          "ok": false
        },
        {
          "t": "Quand la visibilité est bonne",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 291,
    "cat": "Safety",
    "ar": {
      "q": "يحظر على سائقي المركبات، بعد ثلاث سنوات من حيازتهم دفتر السوق، القيادة تحت تأثير الكحول بنسبة تتعدى:",
      "opts": [
        {
          "t": "0.4 غ\\ل",
          "ok": false
        },
        {
          "t": "0.5 غ\\ل",
          "ok": true
        },
        {
          "t": "0.3 غ\\ل",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Drivers who have had their driver’s license for more than three years, should not drive under the influence of alcohol where the level of alcohol in their blood exceeds:",
      "opts": [
        {
          "t": "0.3 grams/liter",
          "ok": false
        },
        {
          "t": "0.4 grams/liter",
          "ok": false
        },
        {
          "t": "0.5 grams/liter",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Il est interdit au conducteur qui dispose d’un permis de conduire depuis plus de trois ans de conduire avec un taux d’alcoolémie supérieur à:",
      "opts": [
        {
          "t": "0.3 grammes/litre",
          "ok": false
        },
        {
          "t": "0.4 grammes/litre",
          "ok": false
        },
        {
          "t": "0.5 grammes/litre",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 292,
    "cat": "Safety",
    "ar": {
      "q": "خلال أول ثلاث سنوات من حيازتك على رخصة سوق، لا يجب أن تتجاوز معدل نسبة الكحول في الدم:",
      "opts": [
        {
          "t": "0 غ\\ل",
          "ok": true
        },
        {
          "t": "0.3 غ\\ل",
          "ok": false
        },
        {
          "t": "0.5 غ\\ل",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "In the first three years of having a driver’s license, the level of alcohol in the blood should not exceed:",
      "opts": [
        {
          "t": "0 grams/liter",
          "ok": true
        },
        {
          "t": "0.3 grams/liter",
          "ok": false
        },
        {
          "t": "0.5 grams/liter",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Il est interdit au conducteur qui dispose d’un permis de conduire depuis moins de trois ans de conduire avec un taux d’alcoolémie supérieur à:",
      "opts": [
        {
          "t": "0 grammes/litre",
          "ok": true
        },
        {
          "t": "0.3 grammes/litre",
          "ok": false
        },
        {
          "t": "0.5 grammes/litre",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 293,
    "cat": "Safety",
    "ar": {
      "q": "يحظر على سائقي المركبات أثناء القيادة:",
      "opts": [
        {
          "t": "استعمال أي وسيلة من أجهزة الاتصالات",
          "ok": true
        },
        {
          "t": "استعمال يد واحدة للقيادة والرد على المكالمة باستعمال اليد الأخرى",
          "ok": false
        },
        {
          "t": "استعمال اليدين للقيادة والرد على المكالمة بواسطة ال Bluetooth",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "It is strictly prohibited for drivers to:",
      "opts": [
        {
          "t": "Use any communication devices",
          "ok": true
        },
        {
          "t": "Use one hand to drive and the other to answer the phone",
          "ok": false
        },
        {
          "t": "Use both hands to drive, and answer the call using bluetooth technology",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Il est interdit au conducteur qui roule sur la route de:",
      "opts": [
        {
          "t": "Utiliser tous les moyens de télécommunication",
          "ok": true
        },
        {
          "t": "Tenir le volant d’une main, et prendre un appel téléphonique de l’autre",
          "ok": false
        },
        {
          "t": "Conduire avec les deux mains, et répondre aux appels téléphoniques via bluetooth",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 294,
    "cat": "Safety",
    "ar": {
      "q": "في حال عدم وجود لوحات تحدد السرعة، تكون السرعة القصوى المسموح بها على الأتوستراد:",
      "opts": [
        {
          "t": "80 كلم\\س",
          "ok": false
        },
        {
          "t": "100 كلم\\س",
          "ok": true
        },
        {
          "t": "120 كلم\\س",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Where there is no speed limit signs, the upper speed limit on the freeway is:",
      "opts": [
        {
          "t": "80 km/hour",
          "ok": false
        },
        {
          "t": "100 km/hour",
          "ok": true
        },
        {
          "t": "120 km/hour",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "En l’absence d’un panneau de signalisation, la vitesse maximale autorisée sur l’autoroute est de:",
      "opts": [
        {
          "t": "80 km/heure",
          "ok": false
        },
        {
          "t": "100 km/heure",
          "ok": true
        },
        {
          "t": "120 km/heure",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 295,
    "cat": "Safety",
    "ar": {
      "q": "في حال عدم وجود لوحات تحدد السرعة، تكون السرعة القصوى المسموح خارج المناطق المأهولة:",
      "opts": [
        {
          "t": "70 كلم\\س",
          "ok": true
        },
        {
          "t": "50 كلم\\س",
          "ok": false
        },
        {
          "t": "60 كلم\\س",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Where there is no speed limit signs, the upper speed limit outside populated areas is:",
      "opts": [
        {
          "t": "50 km/hour",
          "ok": false
        },
        {
          "t": "60 km/hour",
          "ok": false
        },
        {
          "t": "70 km/hour",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "En l’absence d’un panneau de signalisation, la vitesse maximale autorisée en dehors des zones peuplées est de:",
      "opts": [
        {
          "t": "50 km/heure",
          "ok": false
        },
        {
          "t": "60 km/heure",
          "ok": false
        },
        {
          "t": "70 km/heure",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 296,
    "cat": "Safety",
    "ar": {
      "q": "في حال عدم وجود لوحات تحدد السرعة، تكون السرعة القصوى المسموح داخل المناطق المأهولة:",
      "opts": [
        {
          "t": "60 كلم\\س",
          "ok": false
        },
        {
          "t": "40 كلم\\س",
          "ok": false
        },
        {
          "t": "50 كلم\\س",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "Where there is no speed limit signs, the upper speed limit inside populated areas is:",
      "opts": [
        {
          "t": "60 km/hour",
          "ok": false
        },
        {
          "t": "40 km/hour",
          "ok": false
        },
        {
          "t": "50 km/hour",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "En l’absence d’un panneau de signalisation, la vitesse maximale autorisée dans les zones peuplées est de:",
      "opts": [
        {
          "t": "60 km/heure",
          "ok": false
        },
        {
          "t": "40 km/heure",
          "ok": false
        },
        {
          "t": "50 km/heure",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 297,
    "cat": "Safety",
    "ar": {
      "q": "يمكنك الرجوع إلى الوراء على الأوتوستراد، في حال كان المفرق قريب بمسافة:",
      "opts": [
        {
          "t": "10 أمتار",
          "ok": false
        },
        {
          "t": "20 متر",
          "ok": false
        },
        {
          "t": "لا يمكنك الرجوع إلى الوراء بتاتا",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "You can reverse on the freeway if the exist is near, provided you do not go faster than:",
      "opts": [
        {
          "t": "You cannot reverse at all",
          "ok": true
        },
        {
          "t": "10 meters",
          "ok": false
        },
        {
          "t": "20 meters",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Le conducteur peut faire marche arrière sur l’autoroute si la sortie est à:",
      "opts": [
        {
          "t": "La marche arrière est absolument interdite",
          "ok": true
        },
        {
          "t": "10 metres",
          "ok": false
        },
        {
          "t": "20 metres",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 298,
    "cat": "Safety",
    "ar": {
      "q": "يوضع مثلث التحذير أمام أو خلف المركبة تبعاً لوجهة السير، في الطرقات العادية على مسافة:",
      "opts": [
        {
          "t": "20 متر",
          "ok": false
        },
        {
          "t": "30 متر",
          "ok": true
        },
        {
          "t": "40 متر",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "On a normal road, you place the warning triangle in front or behind the vehicle, depending on the direction of traffic, at the following distance from the vehicle:",
      "opts": [
        {
          "t": "20 meters",
          "ok": false
        },
        {
          "t": "30 meters",
          "ok": true
        },
        {
          "t": "40 meters",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Sur les routes ordinaires, Le triangle de présignalisation doit être placé devant ou derrière le véhicule, selon la direction de la circulation, à ____ du véhicule:",
      "opts": [
        {
          "t": "20 metres",
          "ok": false
        },
        {
          "t": "30 metres",
          "ok": true
        },
        {
          "t": "40 metres",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 299,
    "cat": "Safety",
    "ar": {
      "q": "يوضع مثلث التحذير أمام أو خلف المركبة تبعاً لوجهة السير، على الأتوستراد على مسافة:",
      "opts": [
        {
          "t": "50 متر",
          "ok": true
        },
        {
          "t": "60 متر",
          "ok": false
        },
        {
          "t": "70 متر",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "On the freeway, you place the warning triangle in front or behind the vehicle, depending on the direction of traffic, at the following distance from the vehicle:",
      "opts": [
        {
          "t": "60 meters",
          "ok": false
        },
        {
          "t": "70 meters",
          "ok": false
        },
        {
          "t": "50 meters",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Sur l’autoroute, Le triangle de présignalisation doit être placé devant ou derrière le véhicule, selon la direction de la circulation, à ____ du véhicule:",
      "opts": [
        {
          "t": "60 metres",
          "ok": false
        },
        {
          "t": "70 metres",
          "ok": false
        },
        {
          "t": "50 metres",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 301,
    "cat": "Safety",
    "ar": {
      "q": "عندما تتسبب بحادث ولو مادي:",
      "opts": [
        {
          "t": "يحق للسائق الهروب وعدم تحمل المسؤولية",
          "ok": false
        },
        {
          "t": "متابعة السير",
          "ok": false
        },
        {
          "t": "يجب على السائق أن يقف ويقوم بالإجراءات المناسبة",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "When the driver causes an accident, and even if damages are material damages only:",
      "opts": [
        {
          "t": "The driver has the right to flee the scene and avoid responsibility",
          "ok": false
        },
        {
          "t": "The driver should carry on driving",
          "ok": false
        },
        {
          "t": "The driver should stop and take care of the victim",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Si le conducteur cause un accident de route, et même lorsque les dégâts sont limités aux dégâts matériels, le conducteur est tenu à:",
      "opts": [
        {
          "t": "Quitter les lieux et fuir toute responsabilité",
          "ok": false
        },
        {
          "t": "Continuer à rouler",
          "ok": false
        },
        {
          "t": "S’arrêter et suivre les modalités appropriées",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 302,
    "cat": "Safety",
    "ar": {
      "q": "في حال تعطل أضواء المكابح:",
      "opts": [
        {
          "t": "تحتجز السيارة",
          "ok": false
        },
        {
          "t": "كل ما ورد أعلاه",
          "ok": true
        },
        {
          "t": "تعتبر المخالفة من الفئة الثانية",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "If the brake lights are down:",
      "opts": [
        {
          "t": "The car may be impounded",
          "ok": false
        },
        {
          "t": "This is a Class 2 violation",
          "ok": false
        },
        {
          "t": "All of the above",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Si les feux de freinage ne fonctionnent pas:",
      "opts": [
        {
          "t": "Le véhicule peut être confisqué",
          "ok": false
        },
        {
          "t": "Ceci est considéré comme contravention de classe 2",
          "ok": false
        },
        {
          "t": "Toutes les réponses précédentes sont correctes",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 303,
    "cat": "Law",
    "ar": {
      "q": "يجب أن لا يتعدى عمر الإطارات:",
      "opts": [
        {
          "t": "أربعة سنوات من تاريخ صنعها أو 1.6 ملم سماكة الغوما أيهما قبل",
          "ok": false
        },
        {
          "t": "خمسة سنوات من تاريخ صنعها أو 1.6 ملم سماكة الغوما أيهما بعد",
          "ok": false
        },
        {
          "t": "ست سنوات من تاريخ صنعها أو 1.6 ملم سماكة الغوما أيهما قبل",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "The shelf life of tyres does not exceed:",
      "opts": [
        {
          "t": "4 years from manufacturing date or 1.6 mm thread thickness, whichever comes first",
          "ok": false
        },
        {
          "t": "5 years from manufacturing date or 1.6 mm thread thickness, whichever comes last",
          "ok": false
        },
        {
          "t": "6 years from manufacturing date or 1.6 mm thread thickness, whichever comes first",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "La durée de vie maximale du pneu est atteinte:",
      "opts": [
        {
          "t": "à 4 ans depuis sa date de fabrication, ou à une épaisseur de gomme de 1.6 mm - lequel arrive en premier",
          "ok": false
        },
        {
          "t": "à 5 ans depuis sa date de fabrication, ou à une épaisseur de gomme de 1.6 mm - lequel arrive en premier",
          "ok": false
        },
        {
          "t": "à 6 ans depuis sa date de fabrication, ou à une épaisseur de gomme de 1.6 mm - lequel arrive en premier",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 304,
    "cat": "Safety",
    "ar": {
      "q": "عندما تكون الإشارة الضوئية خضراء أثناء ازدحام السير على مستخدمي الطرق:",
      "opts": [
        {
          "t": "عدم تجاوز الإشارة الضوئية الخضراء لعدم عرقلة السير",
          "ok": true
        },
        {
          "t": "السير ببطء لعدم عرقلة السير",
          "ok": false
        },
        {
          "t": "تجاوز الإشارة الضوئية الخضراء بسرعة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "When the traffic light is green, but traffic is congested, road users should:",
      "opts": [
        {
          "t": "Move slowly so as not to obstruct traffic",
          "ok": false
        },
        {
          "t": "Cross the green light quickly",
          "ok": false
        },
        {
          "t": "Refrain from crossing the green light if it would obstruct traffic",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Au feu vert, lors d’un embouteillage, le conducteur doit:",
      "opts": [
        {
          "t": "Rouler lentement",
          "ok": false
        },
        {
          "t": "Traverser rapidement au feu vert",
          "ok": false
        },
        {
          "t": "S’abstenir de traverser afin de ne pas bloquer la circulation",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 305,
    "cat": "Safety",
    "ar": {
      "q": "يمكن استعمال وكالة بيع مركبة لمدة لا تتعدى:",
      "opts": [
        {
          "t": "الشهرين",
          "ok": true
        },
        {
          "t": "الشهر الواحد",
          "ok": false
        },
        {
          "t": "الثلاثة أشهر",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "A power of attorney to sell a vehicle is valid for not more than:",
      "opts": [
        {
          "t": "Two months",
          "ok": true
        },
        {
          "t": "One month",
          "ok": false
        },
        {
          "t": "Three months",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Une procuration pour la vente d’un véhicule est valide pour une période de:",
      "opts": [
        {
          "t": "Deux mois",
          "ok": true
        },
        {
          "t": "Un mois",
          "ok": false
        },
        {
          "t": "Trois mois",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 306,
    "cat": "Safety",
    "ar": {
      "q": "الخطوط المتقطعة في وسط الطريق:",
      "opts": [
        {
          "t": "يمكن السير عليها",
          "ok": false
        },
        {
          "t": "لا يمكن اجتيازها",
          "ok": false
        },
        {
          "t": "يمكن اجتيازها",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "A broken line on the road means:",
      "opts": [
        {
          "t": "You can cross the line",
          "ok": true
        },
        {
          "t": "You can travel on the line",
          "ok": false
        },
        {
          "t": "You cannot cross the line",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Les lignes discontinues au milieu de la route:",
      "opts": [
        {
          "t": "Peuvent être franchises",
          "ok": true
        },
        {
          "t": "Peuvent être chevauchées",
          "ok": false
        },
        {
          "t": "Ne doivent pas être franchises",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 307,
    "cat": "Safety",
    "ar": {
      "q": "يحظر تجهيز كافة أنواع المركبات في مقدمتها بأضواء:",
      "opts": [
        {
          "t": "من غير اللونين الأبيض أو الأصفر",
          "ok": true
        },
        {
          "t": "من غير اللونين الأبيض أو الأزرق",
          "ok": false
        },
        {
          "t": "من غير اللونين الأزرق أو الأصفر",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Vehicles of all types cannot be fitted in the front with lights other than:",
      "opts": [
        {
          "t": "Blue or yellow",
          "ok": false
        },
        {
          "t": "White or blue",
          "ok": false
        },
        {
          "t": "White or yellow",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Il est strictement interdit que les feux à l’avant d’un véhicule, soient de couleur autre que:",
      "opts": [
        {
          "t": "Le bleu ou le jaune",
          "ok": false
        },
        {
          "t": "Le blanc ou le bleu",
          "ok": false
        },
        {
          "t": "Le blanc ou le jaune",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 308,
    "cat": "Safety",
    "ar": {
      "q": "إذا كان المعبد مقسوماً إلى مسلكين مفصولين بخطوط صفراء يجب على السائق في حالة السير العادي أن:",
      "opts": [
        {
          "t": "يستعمل المسلك الأيسر",
          "ok": false
        },
        {
          "t": "يستعمل المسلك الأيمن",
          "ok": true
        },
        {
          "t": "يستعمل المسلك الأوسط",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "If the road is divided into two lanes with a yellow line, the driver should, in normal traffic situation:",
      "opts": [
        {
          "t": "Use the middle lane",
          "ok": false
        },
        {
          "t": "Use the left lane",
          "ok": false
        },
        {
          "t": "Use the right lane",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Si la route est divisée en deux voies par une ligne jaune, le conducteur doit, en cas de circulation normale:",
      "opts": [
        {
          "t": "Circuler au milieu de la route",
          "ok": false
        },
        {
          "t": "Circuler à gauche",
          "ok": false
        },
        {
          "t": "Circuler à droite",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 309,
    "cat": "Safety",
    "ar": {
      "q": "إذا كان المسلك محدداً بخط أصفر متقطع محاذ لخط أصفر متواصل:",
      "opts": [
        {
          "t": "يمكن اجتياز الخطين من ناحية الخط المتواصل ويحظر الاجتياز من ناحية الخط المتقطع",
          "ok": false
        },
        {
          "t": "يحظر اجتياز الخطين من ناحية الخط المتقطع ويحظر الاجتياز من ناحية الخط المتواصل",
          "ok": false
        },
        {
          "t": "يمكن اجتياز الخطين من ناحية الخط المتقطع ويحظر الاجتياز من ناحية الخط المتواصل",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "If the lane is marked with a solid yellow line and a broken yellow line:",
      "opts": [
        {
          "t": "The driver can change lane if the solid line is to the right, and cannot change lane if the broken line is to the right",
          "ok": false
        },
        {
          "t": "The driver cannot change lane if the solid or broken line is to the right",
          "ok": false
        },
        {
          "t": "The driver can change lane if the broken line is to the right, and cannot change lane if the solid line is to the right",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Quand la voie est délimitée par deux lignes jaunes adjacentes, une ligne continue, et une ligne discontinue:",
      "opts": [
        {
          "t": "Le conducteur peut franchir les deux lignes du côté de la ligne continue et ne peut pas les franchir du côté de la ligne discontinue",
          "ok": false
        },
        {
          "t": "Le conducteur ne peut pas franchir les deux lignes ni du côté de la ligne discontinue ni du côté de la ligne continue",
          "ok": false
        },
        {
          "t": "Le conducteur peut franchir les deux lignes du côté de la ligne discontinue et ne peut pas les franchir du côté de la ligne continue",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 310,
    "cat": "Safety",
    "ar": {
      "q": "على السائق أن يعطي أفضلية المرور:",
      "opts": [
        {
          "t": "للسيارات",
          "ok": false
        },
        {
          "t": "للشاحنات",
          "ok": false
        },
        {
          "t": "للمشاة",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "The driver should give the right of way to:",
      "opts": [
        {
          "t": "Pedestrians",
          "ok": true
        },
        {
          "t": "Vehicles",
          "ok": false
        },
        {
          "t": "Trucks",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Le conducteur est tenu de céder la priorité aux:",
      "opts": [
        {
          "t": "Piétons",
          "ok": true
        },
        {
          "t": "Voitures",
          "ok": false
        },
        {
          "t": "Camions",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 311,
    "cat": "Safety",
    "ar": {
      "q": "في الطرقات ذات الانحدار القوي حيث التلاقي مستحيل تكون أفضلية المرور للسيارات:",
      "opts": [
        {
          "t": "وبحسب شكل الطريق",
          "ok": false
        },
        {
          "t": "المتجهة صعوداً",
          "ok": true
        },
        {
          "t": "المتجهة نزولاً",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "In steep descents, the right of way goes to:",
      "opts": [
        {
          "t": "vehicles moving downwards",
          "ok": false
        },
        {
          "t": "Vehicles moving upwards",
          "ok": true
        },
        {
          "t": "It depends on the road itself",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Sur les routes à forte pente, la priorité:",
      "opts": [
        {
          "t": "est donnée au véhicule qui descend",
          "ok": false
        },
        {
          "t": "est donnée au véhicule qui monte",
          "ok": true
        },
        {
          "t": "dépend de la route elle-même",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 312,
    "cat": "Safety",
    "ar": {
      "q": "يجب المحافظة دائما على مسافة أمان داخل المدن:",
      "opts": [
        {
          "t": "ثانيتين",
          "ok": true
        },
        {
          "t": "ثانية",
          "ok": false
        },
        {
          "t": "مترين",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Inside cities, you should always keep a safe distance of:",
      "opts": [
        {
          "t": "1 second",
          "ok": false
        },
        {
          "t": "2 meters",
          "ok": false
        },
        {
          "t": "2 seconds",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Dans les villes, il faut maintenir un espace de sécurité:",
      "opts": [
        {
          "t": "d’une seconde",
          "ok": false
        },
        {
          "t": "de deux mètres",
          "ok": false
        },
        {
          "t": "de deux secondes",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 313,
    "cat": "Safety",
    "ar": {
      "q": "داخل المستديرة تكون دائما الأفضلية:",
      "opts": [
        {
          "t": "للسيارة داخل المستديرة",
          "ok": true
        },
        {
          "t": "للسيارة الأتية من الجهة اليمنى",
          "ok": false
        },
        {
          "t": "للسيارة الأتية من جهة اليسار",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "In entering a roundabout, the right of way is for:",
      "opts": [
        {
          "t": "The vehicle on the left",
          "ok": false
        },
        {
          "t": "The vehicle on the right",
          "ok": false
        },
        {
          "t": "The vehicle that is already in the roundabout",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Dans un rond point, la priorité est toujours:",
      "opts": [
        {
          "t": "au véhicule qui arrive de la gauche",
          "ok": false
        },
        {
          "t": "au véhicule qui arrive de la droite",
          "ok": false
        },
        {
          "t": "au véhicule qui est déjà dans le rond point",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 314,
    "cat": "Safety",
    "ar": {
      "q": "يمنع التجاوز داخل الأنفاق ذات",
      "opts": [
        {
          "t": "المتعددة الاتجاهات",
          "ok": false
        },
        {
          "t": "الاتجاهين",
          "ok": false
        },
        {
          "t": "الاتجاه الواحد",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "Overtaking is not allowed in:",
      "opts": [
        {
          "t": "Multiple lane tunnels",
          "ok": false
        },
        {
          "t": "Double lane tunnels",
          "ok": false
        },
        {
          "t": "Single lane tunnels",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Il est interdit de dépasser dans un tunnel",
      "opts": [
        {
          "t": "à plusieurs voies",
          "ok": false
        },
        {
          "t": "à deux vois",
          "ok": false
        },
        {
          "t": "à voie unique",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 315,
    "cat": "Safety",
    "ar": {
      "q": "عند وجود أشغال عامة يجب على السائق",
      "opts": [
        {
          "t": "إضاءة أنوار السيارة",
          "ok": false
        },
        {
          "t": "السير بسرعة",
          "ok": false
        },
        {
          "t": "تخفيف سرعة مركبته",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "In case of road works, the driver should:",
      "opts": [
        {
          "t": "Turn on his vehicle lights",
          "ok": false
        },
        {
          "t": "Drive fast",
          "ok": false
        },
        {
          "t": "Reduce speed",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "En cas de travaux publics sur la route, le conducteur doit:",
      "opts": [
        {
          "t": "Allumer les feux",
          "ok": false
        },
        {
          "t": "Accélérer",
          "ok": false
        },
        {
          "t": "Ralentir",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 316,
    "cat": "Safety",
    "ar": {
      "q": "يجب جلوس الأطفال دون سن الخامسة على",
      "opts": [
        {
          "t": "حضن الأهل",
          "ok": false
        },
        {
          "t": "المقاعد الخلفية",
          "ok": false
        },
        {
          "t": "المقاعد المخصصة للأطفال",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "Children below the age of five should be seated:",
      "opts": [
        {
          "t": "In their parents’ laps",
          "ok": false
        },
        {
          "t": "In the back seats",
          "ok": false
        },
        {
          "t": "In child seats",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Les enfants de moins de 5 ans doivent s’asseoir:",
      "opts": [
        {
          "t": "Sur les genoux de leurs parents",
          "ok": false
        },
        {
          "t": "Sur le siège arrière",
          "ok": false
        },
        {
          "t": "Dans un siège auto pour enfant",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 317,
    "cat": "Safety",
    "ar": {
      "q": "في حال الاقتراب من تقاطع، تكون الأفضلية دائماً للسائق القادم من جهة:",
      "opts": [
        {
          "t": "داخل التقاطع",
          "ok": false
        },
        {
          "t": "اليسار",
          "ok": false
        },
        {
          "t": "اليمين",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "When vehicles are still approaching an intersection, the right of way is always for the driver coming from:",
      "opts": [
        {
          "t": "Inside the intersection",
          "ok": false
        },
        {
          "t": "The left",
          "ok": false
        },
        {
          "t": "The right",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "En approchant d’une intersection, la priorité est toujours au conducteur qui est:",
      "opts": [
        {
          "t": "Déjà dans l’intersection",
          "ok": false
        },
        {
          "t": "À gauche",
          "ok": false
        },
        {
          "t": "À droite",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 318,
    "cat": "Safety",
    "ar": {
      "q": "يجب على السائق خلال التجاوز عن دراجة هوائية أو دراجة آلية أن لا تقل المسافة الجانبية للتجاوز عن:",
      "opts": [
        {
          "t": "65 Cm",
          "ok": false
        },
        {
          "t": "70 Cm",
          "ok": false
        },
        {
          "t": "75 CM",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "When overtaking a motorbike, the driver should keep a side distance of no less than:",
      "opts": [
        {
          "t": "75 CM",
          "ok": true
        },
        {
          "t": "65 CM",
          "ok": false
        },
        {
          "t": "70 CM",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "En dépassant une bicyclette ou une motocyclette, le conducteur doit maintenir une distance latérale dau moins:",
      "opts": [
        {
          "t": "75 CM",
          "ok": true
        },
        {
          "t": "65 Cm",
          "ok": false
        },
        {
          "t": "70 Cm",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 319,
    "cat": "Safety",
    "ar": {
      "q": "يجب على السائق خلال التجاوز عن سيارة أو مركبة أخرى، أن لا تقل المسافة الجانبية للتجاوز عن:",
      "opts": [
        {
          "t": "45 CM",
          "ok": false
        },
        {
          "t": "60 CM",
          "ok": false
        },
        {
          "t": "50 CM",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "When overtaking another vehicle, the driver should keep a side distance of no less than:",
      "opts": [
        {
          "t": "50 CM",
          "ok": true
        },
        {
          "t": "45 CM",
          "ok": false
        },
        {
          "t": "60 CM",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "En dépassant une voiture ou tout autre véhicule, le conducteur doit maintenir une distance latérale dau moins:",
      "opts": [
        {
          "t": "50 CM",
          "ok": true
        },
        {
          "t": "45 CM",
          "ok": false
        },
        {
          "t": "60 CM",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 320,
    "cat": "Safety",
    "ar": {
      "q": "يحظر على السائقين عرقلة سير المركبات من خلال:",
      "opts": [
        {
          "t": "التوقف المفاجئ بدون سبب مشروع على المعبّد",
          "ok": true
        },
        {
          "t": "التوقف البطيء",
          "ok": false
        },
        {
          "t": "السير على الطريق دون السرعة المعمول بها",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Drivers are prohibited to obstruct traffic by:",
      "opts": [
        {
          "t": "Stopping slowly",
          "ok": false
        },
        {
          "t": "Travelling below the lower speed limit",
          "ok": false
        },
        {
          "t": "Stopping suddenly without a valid reason to do so",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Il est interdit au conducteur de bloquer la circulation:",
      "opts": [
        {
          "t": "en stationnant lentement",
          "ok": false
        },
        {
          "t": "en circulant à une vitesse inférieure à la vitesse de la circulation sur la route",
          "ok": false
        },
        {
          "t": "en s’arrêtant soudain sans raison",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 321,
    "cat": "Safety",
    "ar": {
      "q": "في حال التلاقي على طريق ذو اتجاهين يكون التراجع إلى الوراء:",
      "opts": [
        {
          "t": "للمركبة المنفردة مقابل مجموع المركبات",
          "ok": true
        },
        {
          "t": "للمركبات الثقيلة مقابل المركبات المنفردة",
          "ok": false
        },
        {
          "t": "لمجموعة المركبات مقابل المركبة المنفردة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "When you meet head-on with another vehicle on a two-way road, who should reverse?",
      "opts": [
        {
          "t": "A group of vehicles for a single vehicle",
          "ok": false
        },
        {
          "t": "A single vehicle for a group of vehicles",
          "ok": true
        },
        {
          "t": "Heavy vehicles for a single vehicle",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "En cas de croisement sur une route à deux sens, qui doit faire la marche arrière?",
      "opts": [
        {
          "t": "Plusieurs véhicules pour une seule voiture dans le sens opposé",
          "ok": false
        },
        {
          "t": "Une seule voiture pour plusieurs voitures dans le sens opposé",
          "ok": true
        },
        {
          "t": "Plusieurs poids lourds pour une seule voiture dans le sens opposé",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 322,
    "cat": "Safety",
    "ar": {
      "q": "في حال كان التقاطع مؤلفاً من ثلاثة تفرعات، تكون أفضلية المرور:",
      "opts": [
        {
          "t": "للسير على الطريق بحذر وبروية",
          "ok": false
        },
        {
          "t": "للسائق الأتي من جهة اليمين",
          "ok": false
        },
        {
          "t": "للسائق المتجه على الطريق التي يشكل اثنان منهما طريقاً مستقيماً",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "Who has the right of way on a three forked road?",
      "opts": [
        {
          "t": "The driver who proceeds cautiously",
          "ok": false
        },
        {
          "t": "The driver on the right side",
          "ok": false
        },
        {
          "t": "The driver who is on the straight lane",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Qui a la priorité dans une intersection à trois voies?",
      "opts": [
        {
          "t": "Le conducteur qui roule avec prudence",
          "ok": false
        },
        {
          "t": "Le conducteur qui vient de droite",
          "ok": false
        },
        {
          "t": "Le conducteur qui est sur la voie directe",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 323,
    "cat": "Safety",
    "ar": {
      "q": "عند وجود لافتة على أوتوستراد تشير إلى تحويلة أو إلى اتجاه نحو طريق آخر، على جميع السائقين الذين يريدون الخروج فور رؤيتهم هذه اللافتة القيام:",
      "opts": [
        {
          "t": "بالانحراف الفوري إلى اتجاه اليمين أو اليسار بحسب اتجاه التحويلة التي يرغب سلوكها لعدم عرقلة السير",
          "ok": false
        },
        {
          "t": "بالانحراف التدريجي إلى اتجاه اليمين أو اليسار بحسب اتجاه التحويلة التي يرغب سلوكها",
          "ok": true
        },
        {
          "t": "بالانحراف السريع إلى الوسط بحسب اتجاه التحويلة التي يرغب سلوكها لعدم عرقلة السير",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "When you see on the freeway a sign that indicates that there is a road diversion or that the lane you are on will lead you to another direction, all drivers wishing to exist the lane should:",
      "opts": [
        {
          "t": "Swerve very quickly to the lane that will take them to the desired direction to avoid obstructing traffic",
          "ok": false
        },
        {
          "t": "Swerve immediately left or right to the lane that will take them to the desired direction to avoid obstructing traffic",
          "ok": false
        },
        {
          "t": "Swerve gradually left or right to the lane that will take them to the desired direction",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Lorsqu’il voit sur l’autoroute une plaque de signalisation qui indique un détournement de la route, ou une nouvelle direction, le conducteur doit:",
      "opts": [
        {
          "t": "Se ranger rapidement au milieu, selon la direction à suivre",
          "ok": false
        },
        {
          "t": "Se ranger rapidement vers la gauche ou vers la droite, selon la direction à suivre",
          "ok": false
        },
        {
          "t": "Se ranger progressivement vers la gauche ou vers la droite, selon la direction à suivre",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 324,
    "cat": "Safety",
    "ar": {
      "q": "يتوجب استعمال حزام الأمان لمستعملي المقاعد:",
      "opts": [
        {
          "t": "المقاعد الأمامية والخلفية على الأوتوسترادات في جميع أنواع المركبات",
          "ok": false
        },
        {
          "t": "المقاعد الأمامية فقط في جميع أنواع المركبات",
          "ok": false
        },
        {
          "t": "المقاعد الأمامية والخلفية في جميع أنواع المركبات",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "Seat belts should be fastened by passengers sitting:",
      "opts": [
        {
          "t": "In the front and back seats when on the highway, in all types of vehicles",
          "ok": false
        },
        {
          "t": "In the front seats, in all types of vehicles",
          "ok": false
        },
        {
          "t": "In the front and back seats, in all types of vehicles",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "La ceinture de sécurité est obligatoire",
      "opts": [
        {
          "t": "Sur l’autoroute, pour les passagers occupant les sièges avant et arrière, dans tous genres de véhicules",
          "ok": false
        },
        {
          "t": "Pour les passagers occupant les sièges avant uniquement, dans tous genres de véhicules",
          "ok": false
        },
        {
          "t": "Pour les passagers occupant les sièges avant et arrière, dans tous genres de véhicules",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 325,
    "cat": "Safety",
    "ar": {
      "q": "إذا كانت يد رجل الأمن مرفوعة عاموديا:",
      "opts": [
        {
          "t": "تعني هذه الإشارة أبطئ السرعة",
          "ok": false
        },
        {
          "t": "تعني هذه الإشارة انتباه هناك سير متوقف",
          "ok": false
        },
        {
          "t": "تعني هذه الإشارة (حذار- قف) لكل مستخدمي الطريق",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "When the traffic policeman lifts his hand vertically, it means:",
      "opts": [
        {
          "t": "You have to slow down",
          "ok": false
        },
        {
          "t": "Traffic ahead has come to a halt",
          "ok": false
        },
        {
          "t": "\"Careful and stop\" to all road users",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Si la main du gendarme est levée vers le haut (verticalement), cela signifie:",
      "opts": [
        {
          "t": "Ralentissez rapidement",
          "ok": false
        },
        {
          "t": "Attention, la circulation est bloquée",
          "ok": false
        },
        {
          "t": "Attention, arrêtez-vous (s’applique à tous les usagers de la route)",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 326,
    "cat": "Safety",
    "ar": {
      "q": "إذا كانت يدا رجل الأمن ممدودتين أفقيا:",
      "opts": [
        {
          "t": "تعني هذه الإشارة (تمهل) لكل مستخدمي الطريق القادمين من اتجاهات تتقاطع مع اتجاهات اليد أو اليدين الممدودتين",
          "ok": false
        },
        {
          "t": "تعني هذه الإشارة (إفساح المجال) لكل مستخدمي الطريق القادمين من اتجاهات تتقاطع مع اتجاهات اليد أو اليدين الممدودتين",
          "ok": false
        },
        {
          "t": "تعني هذه الإشارة (التوقف) لكل مستخدمي الطريق القادمين من اتجاهات تتقاطع مع اتجاهات اليد أو اليدين الممدودتين",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "When the traffic policeman’s both hands are stretched horizontally, it means:",
      "opts": [
        {
          "t": "\"Stop\" -- for all road users coming from directions that cross with the stretched hands directions",
          "ok": true
        },
        {
          "t": "\"Slow down\" -- for all road users coming from directions that cross with the stretched hands directions",
          "ok": false
        },
        {
          "t": "\"Make Way\" -- for all road users coming from directions that cross with the stretched hands directions",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Si les deux bras du gendarme sont tendus horizontalement, cela signifie:",
      "opts": [
        {
          "t": "Arrêtez-vous, s’applique à tous les usagers de la route qui viennent des deux sens qui se croisent avec les bras du gendarme",
          "ok": true
        },
        {
          "t": "Ralentissez, s’applique à tous les usagers de la route qui viennent des deux sens qui se croisent avec les bras du gendarme",
          "ok": false
        },
        {
          "t": "Cédez la voie, s’applique à tous les usagers de la route qui viennent des deux sens qui se croisent avec les bras du gendarme",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 327,
    "cat": "Safety",
    "ar": {
      "q": "يجب أن تزود كل مركبة:",
      "opts": [
        {
          "t": "بلوحة تسجيل من الخلف",
          "ok": false
        },
        {
          "t": "بلوحتي تسجيل تحملان رقم تسجيل المركبة في الأمام أوالخلف",
          "ok": false
        },
        {
          "t": "بلوحتي التسجيل تحملان رقم تسجيل المركبة في الأمام والخلف",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "Every vehicle should be fitted with",
      "opts": [
        {
          "t": "Two registration plates with the vehicle number, at the front and back sides of the vehicles",
          "ok": true
        },
        {
          "t": "A registration plate at the back side of the vehicle",
          "ok": false
        },
        {
          "t": "Two registration plates with the vehicle number, at front or back side of the vehicles",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Tout véhicule doit être muni:",
      "opts": [
        {
          "t": "D’une plaque d’immatriculation à l’avant et d’une autre à l’arrière portant le numéro d’enregistrement du véhicule",
          "ok": true
        },
        {
          "t": "D’une plaque d’immatriculation arrière",
          "ok": false
        },
        {
          "t": "De deux plaques d’immatriculation à l’avant ou à l’arrière, portant le numéro d’enregistrement du véhicule",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 328,
    "cat": "Safety",
    "ar": {
      "q": "على السائق تجديد رخصة السوق الخصوصية حتى سن ال ٥٠ كل:",
      "opts": [
        {
          "t": "20 سنة",
          "ok": false
        },
        {
          "t": "5 سنوات",
          "ok": false
        },
        {
          "t": "10 سنوات",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "Up until the age of 50, the driver should renew his driving license, every",
      "opts": [
        {
          "t": "20 years",
          "ok": false
        },
        {
          "t": "5 years",
          "ok": false
        },
        {
          "t": "10 years",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Jusqu’à l’âge de 50 ans, le conducteur de véhicules privés doit renouveler son permis de conduire:",
      "opts": [
        {
          "t": "Tous les 20 ans",
          "ok": false
        },
        {
          "t": "Tous les 5 ans",
          "ok": false
        },
        {
          "t": "Tous les 10 ans",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 329,
    "cat": "Safety",
    "ar": {
      "q": "يحظر استعمال المنبهات الصوتية إلا في الحالات الآتية:",
      "opts": [
        {
          "t": "لتنبيه السائقين الآخرين بوجوب التحرك بسرعة",
          "ok": false
        },
        {
          "t": "لتفادي زحمة السير الخانقة",
          "ok": false
        },
        {
          "t": "إعطاء مستخدمي الطريق الآخرين التنبيهات الضرورية لتفادي وقوع الحوادث",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "Warning sounds can be used only:",
      "opts": [
        {
          "t": "To alert other drivers that they should move quickly",
          "ok": false
        },
        {
          "t": "To escape heavy traffic",
          "ok": false
        },
        {
          "t": "To alarm other road users so as to avoid accidents",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Il est permis au conducteur d’utiliser une alarme sonore uniquement:",
      "opts": [
        {
          "t": "Pour dire aux autres conducteurs qu’il faut aller plus vite",
          "ok": false
        },
        {
          "t": "Pour éviter les embouteillages",
          "ok": false
        },
        {
          "t": "Pour éviter les accidents",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 330,
    "cat": "Safety",
    "ar": {
      "q": "في حال عدم وجود لافتات أوعلامات النزول من السيارة:",
      "opts": [
        {
          "t": "عليه النزول أو الصعود من الجهة التي يراها مناسبة وأسهل لحركته",
          "ok": false
        },
        {
          "t": "عليه النزول أو الصعود من الجهة اليسرى لوجهته",
          "ok": false
        },
        {
          "t": "عليه النزول أو الصعود من الجهة اليمنى لوجهته",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "In case there is no sign that indicates which side of the vehicle should be used to step out of the vehicle",
      "opts": [
        {
          "t": "The passenger should step out from the side that is easier for his movement and that he deems appropriate",
          "ok": false
        },
        {
          "t": "The passenger should step in and out of the vehicle from the door that is on the same side of traffic",
          "ok": false
        },
        {
          "t": "The passenger should step in and out of the vehicle from the door that is on the other side of traffic",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "En cas d’absence d’un panneau qui indique de quel côté sortir de la voiture:",
      "opts": [
        {
          "t": "il faut sortir / monter du côté le plus convenable",
          "ok": false
        },
        {
          "t": "il faut sortir / monter du côté gauche du véhicule",
          "ok": false
        },
        {
          "t": "il faut sortir / monter du côté droit du véhicule",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 331,
    "cat": "Safety",
    "ar": {
      "q": "إذا قام السائق بإنزال الذراع وإصعادها إلى جانب المركبة تعني:",
      "opts": [
        {
          "t": "السيارة معطلة",
          "ok": false
        },
        {
          "t": "الاتجاه إلى اليسار",
          "ok": false
        },
        {
          "t": "تخفيف السرعة والتوقف",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "When the driver waives his hand up and down, it means:",
      "opts": [
        {
          "t": "Car breakdown",
          "ok": false
        },
        {
          "t": "Direction to the left",
          "ok": false
        },
        {
          "t": "Slow down and stop",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Lorsque le conducteur bouge sa main vers le haut et vers le bas, cela signifie:",
      "opts": [
        {
          "t": "que la voiture est en panne",
          "ok": false
        },
        {
          "t": "qu’il se dirige vers la gauche",
          "ok": false
        },
        {
          "t": "Ralentis et arrêtes-toi",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 332,
    "cat": "Safety",
    "ar": {
      "q": "إذا قام السائق بمد الذراع بشكل مستقيم أفقياً تعني:",
      "opts": [
        {
          "t": "الاتجاه للوراء",
          "ok": false
        },
        {
          "t": "إشارة للسيارات بأن السائق يخفف السرعة",
          "ok": false
        },
        {
          "t": "الاتجاه لليسار",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "When the driver stretches his hand horizontally, it means the driver is:",
      "opts": [
        {
          "t": "Reversing",
          "ok": false
        },
        {
          "t": "Turning left",
          "ok": true
        },
        {
          "t": "Slowing down",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Lorsque le conducteur tend sa main horizontalement, cela signifie:",
      "opts": [
        {
          "t": "qu’il veut faire marche arrière",
          "ok": false
        },
        {
          "t": "qu’il se dirige vers la gauche",
          "ok": true
        },
        {
          "t": "qu’il ralentit",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 333,
    "cat": "Safety",
    "ar": {
      "q": "إذا قام السائق برفع الذراع عامودياً تعني:",
      "opts": [
        {
          "t": "التوقف",
          "ok": false
        },
        {
          "t": "الاتجاه إلى اليمين",
          "ok": true
        },
        {
          "t": "الاتجاه إلى اليسار",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "When the driver stretches his hand vertically, it means:",
      "opts": [
        {
          "t": "Stop",
          "ok": false
        },
        {
          "t": "Direction to the left",
          "ok": false
        },
        {
          "t": "Direction to the right",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Lorsque le conducteur lève sa main vers le haut, cela signifie:",
      "opts": [
        {
          "t": "qu’il s’arrête",
          "ok": false
        },
        {
          "t": "qu’il se dirige vers la gauche",
          "ok": false
        },
        {
          "t": "qu’il se dirige vers la droite",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 334,
    "cat": "Safety",
    "ar": {
      "q": "يسمح بعبور الإشارة الحمراء للمركبات المتجهة يميناً شريطة:",
      "opts": [
        {
          "t": "التوقف عند الإشارة ومن ثم تأمين العبور دون تعريض المشاة وحركات السير الأخرى لأي خطر",
          "ok": true
        },
        {
          "t": "السير بسرعة",
          "ok": false
        },
        {
          "t": "لا يسمح للسيارات المتجهة إلى اليمين بعبور الإشارة الحمراء",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Vehicles turning right can cross a red light provided:",
      "opts": [
        {
          "t": "They stop at the traffic light, make sure they can cross without putting pedestrians and vehicles at risk",
          "ok": true
        },
        {
          "t": "They do it quickly",
          "ok": false
        },
        {
          "t": "Vehicles turning right cannot cross a red light",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Les véhicules qui se dirigent vers la droite peuvent franchir un feu rouge à condition:",
      "opts": [
        {
          "t": "que le conducteur s’arrête et vérifie qu’il peut le faire sans aucun danger sur les piétons et la circulation",
          "ok": true
        },
        {
          "t": "que le conducteur le fasse rapidement",
          "ok": false
        },
        {
          "t": "Il est absolument interdit aux véhicules qui se dirigent vers la droite de franchir un feu rouge",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 335,
    "cat": "Safety",
    "ar": {
      "q": "عند وجود خطوط طويلة متواصلة:",
      "opts": [
        {
          "t": "يمنع اجتيازها إلى المسلك أو المسرب المجاور",
          "ok": true
        },
        {
          "t": "يسمح اجتيازها إلى المسلك أو المسرب المجاور بحذر بعد تأمين الطريق",
          "ok": false
        },
        {
          "t": "يسمح اجتيازها لكن شرط الانتقال بسرعة",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "When the road is marked with solid lines:",
      "opts": [
        {
          "t": "The driver cannot change lanes",
          "ok": true
        },
        {
          "t": "The driver can change lanes, but has to do it quickly",
          "ok": false
        },
        {
          "t": "The driver can change lanes, provided he makes sure there is enough gap in the other lane",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Quand la voie est marquée par une ligne continue,",
      "opts": [
        {
          "t": "Il est interdit de franchir la ligne pour passer d’une file à une autre",
          "ok": true
        },
        {
          "t": "Il est permis de franchir la ligne à condition que le conducteur le fasse rapidement",
          "ok": false
        },
        {
          "t": "Il est permis de franchir la ligne pour passer d’une file à une autre, à condition que le conducteur franchisse prudemment",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 336,
    "cat": "Safety",
    "ar": {
      "q": "يحظر وضع الأطفال بالمقاعد الأمامية دون عمر:",
      "opts": [
        {
          "t": "10 سنوات",
          "ok": true
        },
        {
          "t": "12 سنة",
          "ok": false
        },
        {
          "t": "8 سنوات",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Children under ____ cannot sit in the front seat:",
      "opts": [
        {
          "t": "10 years",
          "ok": true
        },
        {
          "t": "12 years",
          "ok": false
        },
        {
          "t": "8 years",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Les sièges à l’avant sont interdits aux enfants de moins de:",
      "opts": [
        {
          "t": "10 ans",
          "ok": true
        },
        {
          "t": "12 ans",
          "ok": false
        },
        {
          "t": "8 ans",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 337,
    "cat": "Safety",
    "ar": {
      "q": "يحظر على أي كان رمي أي شيء من السيارة لأنها:",
      "opts": [
        {
          "t": "تسبب الحوادث وتسد مسارب المياه",
          "ok": true
        },
        {
          "t": "تسبب بإزالة علامات سطح الطريق",
          "ok": false
        },
        {
          "t": "تسبب بعرقلة عمل رجال الأمن",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "It is strictly prohibited to throw stuff from the vehicle as this would:",
      "opts": [
        {
          "t": "Cause road markings to fade away",
          "ok": false
        },
        {
          "t": "Cause accidents, and clog water drainage system",
          "ok": true
        },
        {
          "t": "Obstruct policemen",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Il est interdit de jeter quoi que ce soit de la voiture parce ça risque:",
      "opts": [
        {
          "t": "D’effacer le marquage du sol",
          "ok": false
        },
        {
          "t": "De causer des accidents routiers, et de bloquer les drainages",
          "ok": true
        },
        {
          "t": "Déranger la police routière dans son travail",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 338,
    "cat": "Safety",
    "ar": {
      "q": "ما هو الفرق بين الخطوط البيضاء والصفراء في منتصف الطريق؟",
      "opts": [
        {
          "t": "الخطوط البيضاء تفصل السيارات المتجهة بنفس الاتجاه في حين الصفراء تفصل السيارات التي تسير بوجهتين معاكستين",
          "ok": true
        },
        {
          "t": "الخطوط الصفراء توضع فقط على طرف الطريق في حين البيضاء هي للفصل بين السيارات",
          "ok": false
        },
        {
          "t": "الخطوط الصفراء تكون لوجهة سير واحدة والخطوط البيضاء لوجهتين معاكستين",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "What is the difference between yellow lines and white lines when they are in the middle of the road?",
      "opts": [
        {
          "t": "Yellow lines are used on road sides only, whereas white lines are used to mark vehicle lanes",
          "ok": false
        },
        {
          "t": "Yellow lines are used for one-way roads whereas white lines are used for two-way streets",
          "ok": false
        },
        {
          "t": "White lines demarcate lanes that go in the same direction, yellow lines are demarcate lanes that go in opposite directions",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Quelle est la différence entre une ligne blanche et une ligne jaune au milieu de la route?",
      "opts": [
        {
          "t": "On utilise les lignes jaunes sur les bords de la route alors qu’on utilise les lignes blanches pour délimiter les voies",
          "ok": false
        },
        {
          "t": "On utilise les lignes jaunes sur les routes à sens unique et les lignes blanches sur les routes à deux sens",
          "ok": false
        },
        {
          "t": "On utilise les lignes blanches pour délimiter les voies allant dans un même sens, et on utilise les lignes jaunes pour délimiter deux voies allant dans deux sens opposés",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 339,
    "cat": "Safety",
    "ar": {
      "q": "يمنع الوقوف والتوقف على رؤوس المرتفعات وعلى المنعطفات والتقاطعات والمستديرات والإشارات الضوئية حتى مسافة:",
      "opts": [
        {
          "t": "50 متر",
          "ok": false
        },
        {
          "t": "30 متر",
          "ok": false
        },
        {
          "t": "25 متر",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "Drivers cannot stop and park within a distance of _____ from the top edge of ascent, curb, intersection, roundabout, and traffic light",
      "opts": [
        {
          "t": "50 meters",
          "ok": false
        },
        {
          "t": "30 meters",
          "ok": false
        },
        {
          "t": "25 meters",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Il est interdit de s’arrêter et de stationner à une distance de moins de _____ des sommets des montées, des virages, des intersections, des ronds points, et des feux.",
      "opts": [
        {
          "t": "50 mètres",
          "ok": false
        },
        {
          "t": "30 mètres",
          "ok": false
        },
        {
          "t": "25 mètres",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 340,
    "cat": "Safety",
    "ar": {
      "q": "يحظر على سائق المركبة:",
      "opts": [
        {
          "t": "نقل زجاجات أو عبوات كحول منتهية الصلاحية",
          "ok": false
        },
        {
          "t": "نقل زجاجات أو عبوات كحول مقفلة من مصنعها داخل المركبة",
          "ok": false
        },
        {
          "t": "نقل زجاجات أو عبوات كحول غير مقفلة من مصنعها داخل المركبة",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "Drivers are strictly prohibited to:",
      "opts": [
        {
          "t": "Transport expired bottles or cans o alcohol",
          "ok": false
        },
        {
          "t": "Transport in their vehicles bottles or cans of alcohol that have the manufacturer seal",
          "ok": false
        },
        {
          "t": "Transport in their vehicles unsealed bottles or cans of alcohol",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Il est interdit au conducteur de:",
      "opts": [
        {
          "t": "Transporter dans son véhicule des bouteilles d’alcool ayant dépassé la date d’expiration",
          "ok": false
        },
        {
          "t": "Transporter dans son véhicule des bouteilles d’alcool scellées par le fabricant",
          "ok": false
        },
        {
          "t": "Transporter dans son véhicule des bouteilles d’alcool non scellées par le fabricant",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 341,
    "cat": "Safety",
    "ar": {
      "q": "على المركبات التوقف أو الوقوف:",
      "opts": [
        {
          "t": "على الخطوط البيضاء المخصصة لعبور المشاة",
          "ok": false
        },
        {
          "t": "بعد الخطوط البيضاء المخصصة لعبور المشاة",
          "ok": false
        },
        {
          "t": "قبل الخطوط البيضاء المخصصة لعبور المشاة",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "Drivers should stop and park:",
      "opts": [
        {
          "t": "On white pedestrian crossing stripes",
          "ok": false
        },
        {
          "t": "After white pedestrian crossing stripes",
          "ok": false
        },
        {
          "t": "Before white pedestrian crossing stripes",
          "ok": true
        }
      ]
    },
    "fr": {
      "q": "Le conducteur doit s’arrêter ou stationner:",
      "opts": [
        {
          "t": "Sur les lignes blanches des passages piétons",
          "ok": false
        },
        {
          "t": "Après les lignes blanches des passages piétons",
          "ok": false
        },
        {
          "t": "Avant les lignes blanches des passages piétons",
          "ok": true
        }
      ]
    }
  },
  {
    "code": 342,
    "cat": "Safety",
    "ar": {
      "q": "يحظر على سائق المركبة:",
      "opts": [
        {
          "t": "السير بين الخطوط البيضاء",
          "ok": false
        },
        {
          "t": "السير على الخطوط البيضاء",
          "ok": true
        },
        {
          "t": "تجاوز الخطوط المتقطعة البيضاء",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Drivers are strictly prohibited to:",
      "opts": [
        {
          "t": "Travel on white lines",
          "ok": true
        },
        {
          "t": "Cross white broken lines",
          "ok": false
        },
        {
          "t": "Travel between white lines",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Il est interdit au conducteur de:",
      "opts": [
        {
          "t": "Rouler sur les lignes blanches",
          "ok": true
        },
        {
          "t": "Franchir les lignes blanches discontinues",
          "ok": false
        },
        {
          "t": "Circuler entre les lignes blanches",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 343,
    "cat": "Safety",
    "ar": {
      "q": "عند تعبئة خزان مركبتك بالوقود، عليك:",
      "opts": [
        {
          "t": "أن تبقي المحرك شغالاً",
          "ok": false
        },
        {
          "t": "ألا تهتم لأن هذا الأمر لا ينطوي على أي خطر،",
          "ok": false
        },
        {
          "t": "أن تطفئ محرك المركبة",
          "ok": true
        }
      ]
    },
    "en": {
      "q": "When filling up your car with gas, you should:",
      "opts": [
        {
          "t": "Not care as it does not pose any threat",
          "ok": false
        },
        {
          "t": "Turn off the engine",
          "ok": true
        },
        {
          "t": "Keep the engine running",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Lorsque vous faites le plein de votre véhicule,",
      "opts": [
        {
          "t": "Vous pouvez fumer une cigarette",
          "ok": false
        },
        {
          "t": "Il faut arrêter le moteur",
          "ok": true
        },
        {
          "t": "Il n’est pas obligatoire d’arrêter le moteur",
          "ok": false
        }
      ]
    }
  },
  {
    "code": 344,
    "cat": "Law",
    "ar": {
      "q": "إن القيادة تحت تأثير الأدوية المنومة تكون:",
      "opts": [
        {
          "t": "خطيرة",
          "ok": true
        },
        {
          "t": "غير خطيرة",
          "ok": false
        },
        {
          "t": "أقل تعبا",
          "ok": false
        }
      ]
    },
    "en": {
      "q": "Driving under the influence of sleeping medication is:",
      "opts": [
        {
          "t": "Dangerous",
          "ok": true
        },
        {
          "t": "Delightful",
          "ok": false
        },
        {
          "t": "Not dangerous",
          "ok": false
        }
      ]
    },
    "fr": {
      "q": "Conduire sous l’influence des médicaments est:",
      "opts": [
        {
          "t": "Dangereux",
          "ok": true
        },
        {
          "t": "Moins pénible",
          "ok": false
        },
        {
          "t": "Sans danger",
          "ok": false
        }
      ]
    }
  }
];
