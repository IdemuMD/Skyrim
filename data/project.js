export const project = {
  meta: {
    title: "Kulturmøter i Skyrim",
    subtitle: "Et lorekart over konflikt, tilhørighet og makt i provinsen Skyrim"
  },
  intro:
    "Utforsk viktige kulturmøter i Skyrim gjennom stedene der de blir tydeligest. Velg et punkt på kartet for å lese hvem kulturene er, hva konflikten handler om, og hvorfor området er vanskelig for dem som lever der.",
  analyses: [
    {
      id: "windhelm",
      shortTitle: "Windhelm",
      title: "Norder og Dunmer i Windhelm",
      place: "Windhelm",
      region: "Øst-Skyrim",
      mapLabel: "Windhelm",
      caption: "Dunmer-flyktninger lever i Gray Quarter i en by styrt av norder.",
      groups: ["Norder", "Dunmer"],
      themes: ["flyktninger", "mistillit", "byrom", "borgerkrig"],
      lead:
        "Windhelm er en av de tydeligste byene i Skyrim når det gjelder kulturmøter. Byen er gammel, kald og stolt av nordisk tradisjon, men den rommer også Dunmer som flyktet fra Morrowind etter katastrofer og uro.",
      story: [
        "Dunmer-befolkningen bor hovedsakelig i Gray Quarter, et område som skiller seg tydelig fra resten av byen. Det er ikke bare et vanlig nabolag, men et sted som viser at Dunmer er til stede i Windhelm uten å bli helt inkludert i byen.",
        "Mange norder i Windhelm ser på seg selv som de egentlige eierne av Skyrim. Samtidig blir Dunmer ofte møtt med mistanke og nedsettende kommentarer. Kulturmøtet blir derfor ikke bare et møte mellom to folk, men mellom en majoritet som har makt i byen og en minoritet som prøver å skape et nytt liv.",
        "Konflikten blir ekstra spent fordi Windhelm også er sentrum for Stormcloak-opprøret. Når byen er så sterkt knyttet til nordisk identitet, blir det vanskeligere for andre grupper å bli sett som fullverdige innbyggere."
      ],
      conflict:
        "Konflikten handler om hvem Windhelm egentlig er til for. Norder ser byen som et symbol på nordisk selvstyre, mens Dunmer trenger trygghet, arbeid og et sted å høre til.",
      challenge:
        "Utfordringen er at Dunmer kan bo i byen uten å bli behandlet som en naturlig del av fellesskapet. Gray Quarter viser hvordan utenforskap kan bli bygget inn i selve byen.",
      details: [
        {
          heading: "Hvem møtes?",
          text:
            "Norder er majoritetskulturen i Windhelm og knytter byen til gammel nordisk historie. Dunmer kommer fra Morrowind og bærer med seg en annen religion, annen historie og andre erfaringer."
        },
        {
          heading: "Hva gjør stedet viktig?",
          text:
            "Windhelm er ikke nøytral bakgrunn. Byens inndeling, språkbruk og politiske stemning gjør kulturmøtet synlig hver gang spilleren går gjennom gatene."
        },
        {
          heading: "Hva kan spilleren legge merke til?",
          text:
            "Se etter hvordan folk snakker om Gray Quarter, hvem som får eie byens stolthet, og hvilke grupper som plasseres i utkanten av fellesskapet."
        }
      ],
      sourceUrl: "https://en.uesp.net/wiki/Skyrim:Grey_Quarter"
    },
    {
      id: "markarth",
      shortTitle: "Markarth",
      title: "Forsworn og makten i Markarth",
      place: "Markarth",
      region: "The Reach",
      mapLabel: "Markarth",
      caption: "Reachmen og norder/imperiale makter kjemper om The Reach.",
      groups: ["Reachmen", "Forsworn", "Norder", "Imperiet"],
      themes: ["land", "opprør", "historie", "kontroll"],
      lead:
        "Markarth ligger i The Reach, et område der historien ikke er fredelig. Byen er mektig og rik, men rundt og under den finnes en konflikt om hvem som egentlig hører hjemme i området.",
      story: [
        "Forsworn består hovedsakelig av Reachmen som mener at The Reach er deres land. For dem er Markarth og områdene rundt ikke bare strategiske steder, men hjemlandet deres. De ser styret i Markarth som en okkupasjon.",
        "Fra byens perspektiv blir Forsworn ofte fremstilt som farlige opprørere og banditter. Fra Forsworn-perspektivet er volden en kamp mot et system som har tatt makten over landet deres. Spillet lar dermed spilleren møte en konflikt der samme handling kan forstås veldig forskjellig avhengig av hvem som forteller historien.",
        "Markarth er derfor et kulturmøte mellom lokal identitet og ytre kontroll. Det handler om land, ære, hevn og hvem som får bestemme hva The Reach betyr."
      ],
      conflict:
        "Konflikten handler om eierskap til The Reach. Markarths ledere vil beholde orden og kontroll, mens Forsworn kjemper for å ta tilbake landet de mener ble tatt fra dem.",
      challenge:
        "Utfordringen er at begge sider bruker frykt og vold. Det gjør det vanskelig å finne en enkel helt/skurk-forklaring, selv om spilleren tydelig ser lidelsen konflikten skaper.",
      details: [
        {
          heading: "Hvem møtes?",
          text:
            "Reachmen og Forsworn står mot norder, imperiale interesser og de mektige familiene i Markarth. Kulturmøtet er også et møte mellom lokal tradisjon og statlig kontroll."
        },
        {
          heading: "Hva gjør stedet viktig?",
          text:
            "Markarth er en by av stein, sølv og gamle ruiner. Den føles solid og mektig, men under overflaten ligger en konflikt som hele tiden truer med å bryte ut."
        },
        {
          heading: "Hva kan spilleren legge merke til?",
          text:
            "Legg merke til hvordan Forsworn omtales, hvordan vaktene og adelen holder kontroll, og hvordan The Reach virker som et område der historien aldri er ferdig."
        }
      ],
      sourceUrl: "https://en.uesp.net/wiki/Skyrim:Forsworn"
    },
    {
      id: "thalmor",
      shortTitle: "Talos-forbudet",
      title: "Thalmor og Talos-forbudet",
      place: "Skyrim",
      region: "Hele provinsen",
      mapLabel: "Talos-forbud",
      caption: "Thalmor håndhever et forbud som treffer nordisk tro og identitet.",
      groups: ["Thalmor", "Norder", "Imperiet"],
      themes: ["religion", "identitet", "lov", "opprør"],
      lead:
        "Talos-forbudet er ikke knyttet til én by, men merkes over hele Skyrim. Det handler om religion, stolthet og hvem som får bestemme hvilke guder folk kan dyrke.",
      story: [
        "Etter White-Gold Concordat blir Talos-dyrkelse forbudt i imperiet. For Thalmor er dette en politisk og religiøs seier. For mange norder er det et angrep på noe dypt personlig, fordi Talos er knyttet til nordisk historie og heltefortellinger.",
        "Thalmor-justiciarer dukker opp i Skyrim for å håndheve forbudet. Dermed blir tro ikke bare noe privat, men noe som kan føre til arrestasjon, forhør og frykt. Folk som tidligere kunne be åpent, må skjule symboler og ritualer.",
        "Dette er en av grunnene til at konflikten mellom Imperiet og Stormcloaks blir så sterk. For noen virker Imperiet som en nødvendig beskyttelse mot større krig. For andre virker Imperiet svakt fordi det lar Thalmor styre over nordisk tro."
      ],
      conflict:
        "Konflikten handler om kontroll over tro og symboler. Thalmor vil fjerne Talos-dyrkelsen, mens mange norder ser Talos som en del av hvem de er.",
      challenge:
        "Utfordringen er at forbudet gjør hverdagslig religiøs praksis til politisk motstand. Selv små handlinger kan bli farlige.",
      details: [
        {
          heading: "Hvem møtes?",
          text:
            "Thalmor representerer Aldmeri Dominion og en streng politisk-religiøs makt. Norder som dyrker Talos opplever forbudet som et angrep på både tro og kultur."
        },
        {
          heading: "Hva gjør konflikten viktig?",
          text:
            "Talos-forbudet forklarer hvorfor Skyrim ikke bare er i borgerkrig om politikk, men også om identitet, ære og retten til å holde fast ved egne tradisjoner."
        },
        {
          heading: "Hva kan spilleren legge merke til?",
          text:
            "Se etter Talos-helligdommer, Thalmor-patruljer og samtaler der folk skiller mellom lojalitet til Imperiet og lojalitet til Skyrim."
        }
      ],
      sourceUrl: "https://en.uesp.net/wiki/Lore:White-Gold_Concordat"
    },
    {
      id: "caravans",
      shortTitle: "Karavaner og havner",
      title: "Khajiit og Argonianer i utkanten",
      place: "Handelsruter og havner",
      region: "Utenfor bymurene",
      mapLabel: "Karavaner",
      caption: "Khajiit og Argonianer lever tett på Skyrim, men ofte utenfor byens fulle fellesskap.",
      groups: ["Khajiit", "Argonianer", "Norder"],
      themes: ["handel", "arbeid", "mistanke", "utenforskap"],
      lead:
        "Ikke alle kulturmøter i Skyrim skjer i store kriger. Noen vises i hverdagen: hvem som får komme inn i byen, hvem som arbeider på havna, og hvem folk automatisk mistenker.",
      story: [
        "Khajiit-karavanene reiser mellom byene og handler med folk, men de holder seg ofte utenfor bymurene. De er nyttige for handel, men blir samtidig møtt med mistanke og fordommer.",
        "Argonianer blir særlig synlige i Windhelm, der flere arbeider ved havna og lever med lav status. De er fysisk nær byen, men sosialt langt unna byens makt og trygghet.",
        "Dette kulturmøtet er mindre dramatisk enn en borgerkrig, men nettopp derfor er det viktig. Det viser hvordan utenforskap kan bli normalt: folk venner seg til at enkelte grupper alltid står utenfor porten eller nederst i arbeidslivet."
      ],
      conflict:
        "Konflikten handler om tillit og tilgang. Khajiit og Argonianer får delta i økonomien, men blir ikke alltid behandlet som likeverdige deler av samfunnet.",
      challenge:
        "Utfordringen er at fordommene er hverdagslige. De trenger ikke alltid store lover eller slagmarker for å påvirke livet til gruppene.",
      details: [
        {
          heading: "Hvem møtes?",
          text:
            "Khajiit møter Skyrim som reisende handelsfolk, mens Argonianer ofte møter provinsen gjennom arbeid og migrasjon. Begge skiller seg tydelig fra nordisk majoritetskultur."
        },
        {
          heading: "Hva gjør stedet viktig?",
          text:
            "Byporter, handelsplasser og havner viser hvem som får være inne, hvem som må vente utenfor, og hvem som gjør arbeid andre ikke legger merke til."
        },
        {
          heading: "Hva kan spilleren legge merke til?",
          text:
            "Legg merke til hvor Khajiit-karavanene slår leir, hvordan folk snakker om dem, og hvordan Argonianer plasseres i byens arbeidshierarki."
        }
      ],
      sourceUrl: "https://en.uesp.net/wiki/Skyrim:Khajiit_Traders"
    }
  ],
  sources: [
    {
      title: "Kartbilde: Province of Skyrim",
      description: "Kartet som brukes som interaktiv bakgrunn for kulturmøtene.",
      url: "https://majamaki.com/wp-content/uploads/2011/12/province-of-skyrim-collector-map-lg.jpg"
    },
    {
      title: "UESP: Gray Quarter",
      description: "Lore om Dunmer i Windhelm og området Gray Quarter.",
      url: "https://en.uesp.net/wiki/Skyrim:Grey_Quarter"
    },
    {
      title: "UESP: Forsworn",
      description: "Bakgrunn om Forsworn, Reachmen og konflikten i The Reach.",
      url: "https://en.uesp.net/wiki/Skyrim:Forsworn"
    },
    {
      title: "UESP: White-Gold Concordat",
      description: "Bakgrunn for Talos-forbudet og Thalmors rolle etter krigen.",
      url: "https://en.uesp.net/wiki/Lore:White-Gold_Concordat"
    },
    {
      title: "UESP: Khajiit Traders",
      description: "Lore om Khajiit-karavaner og handelsrutene i Skyrim.",
      url: "https://en.uesp.net/wiki/Skyrim:Khajiit_Traders"
    }
  ]
};
