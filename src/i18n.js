/**
 * Translations of the installer. English is at the root, the other languages have their own path, e.g. /de/
 * (see webpack.config.js).
 * The language is, in order of priority:
 * 1. the path, e.g. /de/ or /zh-tw/
 * 2. the "lang" query parameter (the translated pages of tactilityproject.org link with it, e.g. ?lang=de)
 * 3. the language picked in the language menu (remembered in localStorage)
 * 4. the first of the browser's preferred languages that is available
 * 5. English
 * The URL is then rewritten to the path of that language, e.g. /?lang=de#lilygo-tdeck -> /de/#lilygo-tdeck
 * So "/" shows English only when nothing above asks for another language.
 *
 * Texts with {name} placeholders are filled in by t(key, { name: value }).
 * Texts that come from the firmware index on the CDN (device warnings and notes) are not translated.
 */

const WEBSITE = 'https://tactilityproject.org';
const STORAGE_KEY = 'language';

// Language names and the page metadata (title, description), shared with webpack.config.js.
// The language menu keeps their order: Latin-script languages alphabetically by their own name,
// then the others by country code (CN, JP, KR, TW). See README.md.
import languages from './languages.json';

export const LANGUAGES = languages;

const STRINGS = {
    en: {
        brandSub: 'Web Installer',
        language: 'Language',
        otherInstallMethods: 'Other install methods',
        support: 'Support',
        introTitle: 'Install Tactility on your device',
        introText: 'Connect your ESP32 device over USB, pick it from the list and flash it straight from the browser.',
        unsupportedBrowser: 'Your browser does not support Web Serial. Use a desktop version of Chrome, Edge or Opera, or check the <a href="{url}">alternative install methods</a>.',
        insecure: 'Installing only works when this page is opened over HTTPS or on localhost.',
        chooseDevice: 'Choose your device',
        searchPlaceholder: 'Search by brand or name…',
        searchLabel: 'Search devices by brand or name',
        loadingDevices: 'Loading devices…',
        pickVersion: 'Pick a version and install',
        selectDevice: 'Select a device to continue.',
        version: 'Version',
        versionStable: 'Stable',
        versionBeta: 'Beta',
        versionDevelop: 'Develop',
        installNow: 'Install now',
        noStable: 'Not on Stable yet',
        stableOnly: 'Stable only',
        incubating: 'Incubating',
        noMatch: 'No devices match “{query}”.',
        deviceCount: '{count} supported devices',
        deviceCountFiltered: '{count} of {total} devices',
        unavailable: 'Unavailable',
        noBuild: 'No {version} build for this device',
        builtOn: 'Built on {date} from commit {commit}',
        incubatingNotice: 'This device is incubating. It is not fully implemented!',
        developNotice: 'Develop has the latest changes, including breaking changes, and is meant for development. Apps in the App Hub may not work with it yet.',
        showDevelop: 'Show Develop builds',
        staleStableNotice: 'The Stable build currently lacks many of the latest features and fixes. It is recommended to install the Beta build instead.',
        staleStableConfirm: 'Install the old Stable build anyway',
        loadFailed: 'Failed to fetch device info.',
        tryAgain: 'Try again',
        installLabel: 'Tactility {version} for {device}',
        openPortFailed: 'Failed to open the serial port: {message}',
        installTitle: 'Install Tactility',
        installSummary: '{label} will be installed on the device you selected.',
        eraseFirst: 'Erase the device first',
        eraseHint: 'Recommended when installing for the first time. Deletes all data on the device.',
        cancel: 'Cancel',
        install: 'Install',
        installing: 'Installing',
        keepConnected: 'Keep the device connected and this page open.',
        close: 'Close',
        log: 'Log',
        preparing: 'Preparing…',
        connecting: 'Connecting to the device…',
        connectFailed: 'Failed to connect to the device. Make sure no other program is using it, then try again while holding the BOOT button.',
        wrongChip: 'The connected device has an {chip} chip, which this firmware does not support. Check that you selected the right device.',
        downloading: 'Downloading firmware…',
        downloadFailed: 'Failed to download {url}. Check your internet connection.',
        downloadFailedStatus: 'Failed to download {url} (HTTP {status}).',
        erasing: 'Erasing the device. This can take a minute…',
        installProgress: 'Installing… {percent}%',
        restarting: 'Restarting the device…',
        complete: 'Installation complete',
        completeText: '{label} is installed. Your device is restarting.',
        failed: 'Installation failed',
        failedText: 'Installation failed: {message} Reconnect the device and try again.',
    },
    de: {
        brandSub: 'Web-Installer',
        language: 'Sprache',
        otherInstallMethods: 'Andere Installationswege',
        support: 'Hilfe',
        introTitle: 'Installiere Tactility auf deinem Gerät',
        introText: 'Verbinde dein ESP32-Gerät per USB, wähle es aus der Liste und flashe es direkt aus dem Browser.',
        unsupportedBrowser: 'Dein Browser unterstützt Web Serial nicht. Nutze eine Desktop-Version von Chrome, Edge oder Opera oder sieh dir die <a href="{url}">anderen Installationswege</a> an.',
        insecure: 'Die Installation funktioniert nur, wenn diese Seite über HTTPS oder auf localhost geöffnet ist.',
        chooseDevice: 'Wähle dein Gerät',
        searchPlaceholder: 'Nach Marke oder Name suchen…',
        searchLabel: 'Geräte nach Marke oder Name durchsuchen',
        loadingDevices: 'Geräte werden geladen…',
        pickVersion: 'Version wählen und installieren',
        selectDevice: 'Wähle ein Gerät, um fortzufahren.',
        version: 'Version',
        versionStable: 'Stabil',
        versionBeta: 'Beta',
        versionDevelop: 'Entwicklung',
        installNow: 'Jetzt installieren',
        noStable: 'Noch nicht in Stabil',
        stableOnly: 'Nur Stabil',
        incubating: 'In Entwicklung',
        noMatch: 'Keine Geräte passen zu „{query}“.',
        deviceCount: '{count} unterstützte Geräte',
        deviceCountFiltered: '{count} von {total} Geräten',
        unavailable: 'Nicht verfügbar',
        noBuild: 'Kein {version}-Build für dieses Gerät',
        builtOn: 'Erstellt am {date} aus Commit {commit}',
        incubatingNotice: 'Dieses Gerät ist noch in Entwicklung. Es ist nicht vollständig implementiert!',
        developNotice: 'Entwicklung enthält die neuesten Änderungen, auch inkompatible, und ist für die Entwicklung gedacht. Apps aus dem App Hub funktionieren damit eventuell noch nicht.',
        showDevelop: 'Entwicklung-Builds anzeigen',
        staleStableNotice: 'Dem Stabil-Build fehlen derzeit viele der neuesten Funktionen und Fehlerbehebungen. Es wird empfohlen, stattdessen den Beta-Build zu installieren.',
        staleStableConfirm: 'Den alten Stabil-Build trotzdem installieren',
        loadFailed: 'Die Geräteinformationen konnten nicht geladen werden.',
        tryAgain: 'Erneut versuchen',
        installLabel: 'Tactility {version} für {device}',
        openPortFailed: 'Die serielle Schnittstelle konnte nicht geöffnet werden: {message}',
        installTitle: 'Tactility installieren',
        installSummary: '{label} wird auf dem ausgewählten Gerät installiert.',
        eraseFirst: 'Gerät vorher löschen',
        eraseHint: 'Empfohlen bei der ersten Installation. Löscht alle Daten auf dem Gerät.',
        cancel: 'Abbrechen',
        install: 'Installieren',
        installing: 'Installation läuft',
        keepConnected: 'Lass das Gerät verbunden und diese Seite geöffnet.',
        close: 'Schließen',
        log: 'Protokoll',
        preparing: 'Vorbereitung…',
        connecting: 'Verbindung zum Gerät wird hergestellt…',
        connectFailed: 'Keine Verbindung zum Gerät. Stelle sicher, dass kein anderes Programm es verwendet, und versuche es erneut, während du die BOOT-Taste gedrückt hältst.',
        wrongChip: 'Das verbundene Gerät hat einen {chip}-Chip, den diese Firmware nicht unterstützt. Prüfe, ob du das richtige Gerät ausgewählt hast.',
        downloading: 'Firmware wird heruntergeladen…',
        downloadFailed: '{url} konnte nicht heruntergeladen werden. Prüfe deine Internetverbindung.',
        downloadFailedStatus: '{url} konnte nicht heruntergeladen werden (HTTP {status}).',
        erasing: 'Gerät wird gelöscht. Das kann eine Minute dauern…',
        installProgress: 'Installation… {percent} %',
        restarting: 'Gerät wird neu gestartet…',
        complete: 'Installation abgeschlossen',
        completeText: '{label} ist installiert. Dein Gerät startet neu.',
        failed: 'Installation fehlgeschlagen',
        failedText: 'Installation fehlgeschlagen: {message} Verbinde das Gerät erneut und versuche es noch einmal.',
    },
    es: {
        brandSub: 'Instalador web',
        language: 'Idioma',
        otherInstallMethods: 'Otras formas de instalar',
        support: 'Ayuda',
        introTitle: 'Instala Tactility en tu dispositivo',
        introText: 'Conecta tu dispositivo ESP32 por USB, elígelo de la lista y flashéalo directamente desde el navegador.',
        unsupportedBrowser: 'Tu navegador no es compatible con Web Serial. Usa una versión de escritorio de Chrome, Edge u Opera, o consulta las <a href="{url}">otras formas de instalar</a>.',
        insecure: 'La instalación solo funciona si esta página se abre por HTTPS o en localhost.',
        chooseDevice: 'Elige tu dispositivo',
        searchPlaceholder: 'Busca por marca o nombre…',
        searchLabel: 'Buscar dispositivos por marca o nombre',
        loadingDevices: 'Cargando dispositivos…',
        pickVersion: 'Elige una versión e instala',
        selectDevice: 'Selecciona un dispositivo para continuar.',
        version: 'Versión',
        versionStable: 'Estable',
        versionBeta: 'Beta',
        versionDevelop: 'Desarrollo',
        installNow: 'Instalar ahora',
        noStable: 'Aún no en Estable',
        stableOnly: 'Solo Estable',
        incubating: 'En desarrollo',
        noMatch: 'Ningún dispositivo coincide con «{query}».',
        deviceCount: '{count} dispositivos compatibles',
        deviceCountFiltered: '{count} de {total} dispositivos',
        unavailable: 'No disponible',
        noBuild: 'No hay versión {version} para este dispositivo',
        builtOn: 'Compilado el {date} a partir del commit {commit}',
        incubatingNotice: 'Este dispositivo está en desarrollo. ¡No está implementado por completo!',
        developNotice: 'Desarrollo tiene los últimos cambios, incluidos los incompatibles, y está pensada para el desarrollo. Es posible que las apps del App Hub aún no funcionen con ella.',
        showDevelop: 'Mostrar versiones de Desarrollo',
        staleStableNotice: 'A la versión Estable le faltan actualmente muchas de las últimas funciones y correcciones. Se recomienda instalar la versión Beta.',
        staleStableConfirm: 'Instalar la versión Estable antigua de todos modos',
        loadFailed: 'No se pudo cargar la información de los dispositivos.',
        tryAgain: 'Reintentar',
        installLabel: 'Tactility {version} para {device}',
        openPortFailed: 'No se pudo abrir el puerto serie: {message}',
        installTitle: 'Instalar Tactility',
        installSummary: 'Se instalará {label} en el dispositivo que has seleccionado.',
        eraseFirst: 'Borrar el dispositivo antes',
        eraseHint: 'Recomendado en la primera instalación. Elimina todos los datos del dispositivo.',
        cancel: 'Cancelar',
        install: 'Instalar',
        installing: 'Instalando',
        keepConnected: 'Mantén el dispositivo conectado y esta página abierta.',
        close: 'Cerrar',
        log: 'Registro',
        preparing: 'Preparando…',
        connecting: 'Conectando con el dispositivo…',
        connectFailed: 'No se pudo conectar con el dispositivo. Asegúrate de que ningún otro programa lo esté usando y vuelve a intentarlo mientras mantienes pulsado el botón BOOT.',
        wrongChip: 'El dispositivo conectado tiene un chip {chip}, que este firmware no admite. Comprueba que has seleccionado el dispositivo correcto.',
        downloading: 'Descargando el firmware…',
        downloadFailed: 'No se pudo descargar {url}. Comprueba tu conexión a internet.',
        downloadFailedStatus: 'No se pudo descargar {url} (HTTP {status}).',
        erasing: 'Borrando el dispositivo. Puede tardar un minuto…',
        installProgress: 'Instalando… {percent} %',
        restarting: 'Reiniciando el dispositivo…',
        complete: 'Instalación completada',
        completeText: '{label} está instalado. Tu dispositivo se está reiniciando.',
        failed: 'La instalación ha fallado',
        failedText: 'La instalación ha fallado: {message} Vuelve a conectar el dispositivo e inténtalo de nuevo.',
    },
    fr: {
        brandSub: 'Installateur web',
        language: 'Langue',
        otherInstallMethods: 'Autres méthodes d’installation',
        support: 'Aide',
        introTitle: 'Installez Tactility sur votre appareil',
        introText: 'Connectez votre appareil ESP32 en USB, choisissez-le dans la liste et flashez-le directement depuis le navigateur.',
        unsupportedBrowser: 'Votre navigateur ne prend pas en charge Web Serial. Utilisez une version de bureau de Chrome, Edge ou Opera, ou consultez les <a href="{url}">autres méthodes d’installation</a>.',
        insecure: 'L’installation ne fonctionne que si cette page est ouverte en HTTPS ou sur localhost.',
        chooseDevice: 'Choisissez votre appareil',
        searchPlaceholder: 'Rechercher par marque ou nom…',
        searchLabel: 'Rechercher des appareils par marque ou nom',
        loadingDevices: 'Chargement des appareils…',
        pickVersion: 'Choisissez une version et installez',
        selectDevice: 'Sélectionnez un appareil pour continuer.',
        version: 'Version',
        versionStable: 'Stable',
        versionBeta: 'Bêta',
        versionDevelop: 'Développement',
        installNow: 'Installer maintenant',
        noStable: 'Pas encore en Stable',
        stableOnly: 'Stable uniquement',
        incubating: 'En développement',
        noMatch: 'Aucun appareil ne correspond à « {query} ».',
        deviceCount: '{count} appareils pris en charge',
        deviceCountFiltered: '{count} appareils sur {total}',
        unavailable: 'Indisponible',
        noBuild: 'Aucune version {version} pour cet appareil',
        builtOn: 'Compilé le {date} à partir du commit {commit}',
        incubatingNotice: 'Cet appareil est en développement. Il n’est pas entièrement implémenté !',
        developNotice: 'Développement contient les dernières modifications, y compris celles qui cassent la compatibilité, et sert au développement. Les applications de l’App Hub peuvent ne pas encore fonctionner avec.',
        showDevelop: 'Afficher les versions Développement',
        staleStableNotice: 'Il manque actuellement à la version Stable de nombreuses fonctionnalités et corrections récentes. Il est recommandé d’installer plutôt la version Bêta.',
        staleStableConfirm: 'Installer quand même l’ancienne version Stable',
        loadFailed: 'Impossible de récupérer les informations des appareils.',
        tryAgain: 'Réessayer',
        installLabel: 'Tactility {version} pour {device}',
        openPortFailed: 'Impossible d’ouvrir le port série : {message}',
        installTitle: 'Installer Tactility',
        installSummary: '{label} va être installé sur l’appareil sélectionné.',
        eraseFirst: 'Effacer l’appareil d’abord',
        eraseHint: 'Recommandé lors de la première installation. Supprime toutes les données de l’appareil.',
        cancel: 'Annuler',
        install: 'Installer',
        installing: 'Installation en cours',
        keepConnected: 'Gardez l’appareil connecté et cette page ouverte.',
        close: 'Fermer',
        log: 'Journal',
        preparing: 'Préparation…',
        connecting: 'Connexion à l’appareil…',
        connectFailed: 'Impossible de se connecter à l’appareil. Vérifiez qu’aucun autre programme ne l’utilise, puis réessayez en maintenant le bouton BOOT enfoncé.',
        wrongChip: 'L’appareil connecté possède une puce {chip}, que ce firmware ne prend pas en charge. Vérifiez que vous avez sélectionné le bon appareil.',
        downloading: 'Téléchargement du firmware…',
        downloadFailed: 'Impossible de télécharger {url}. Vérifiez votre connexion internet.',
        downloadFailedStatus: 'Impossible de télécharger {url} (HTTP {status}).',
        erasing: 'Effacement de l’appareil. Cela peut prendre une minute…',
        installProgress: 'Installation… {percent} %',
        restarting: 'Redémarrage de l’appareil…',
        complete: 'Installation terminée',
        completeText: '{label} est installé. Votre appareil redémarre.',
        failed: 'Échec de l’installation',
        failedText: 'Échec de l’installation : {message} Reconnectez l’appareil et réessayez.',
    },
    ja: {
        brandSub: 'Webインストーラー',
        language: '言語',
        otherInstallMethods: 'ほかのインストール方法',
        support: 'サポート',
        introTitle: 'デバイスにTactilityをインストール',
        introText: 'ESP32デバイスをUSBで接続し、リストから選んで、ブラウザーから直接書き込みます。',
        unsupportedBrowser: 'お使いのブラウザーはWeb Serialに対応していません。デスクトップ版のChrome、Edge、Operaを使うか、<a href="{url}">ほかのインストール方法</a>をご覧ください。',
        insecure: 'インストールは、このページをHTTPSまたはlocalhostで開いた場合のみ動作します。',
        chooseDevice: 'デバイスを選ぶ',
        searchPlaceholder: 'メーカー名や製品名で検索…',
        searchLabel: 'メーカー名や製品名でデバイスを検索',
        loadingDevices: 'デバイスを読み込んでいます…',
        pickVersion: 'バージョンを選んでインストール',
        selectDevice: '続けるにはデバイスを選んでください。',
        version: 'バージョン',
        versionStable: '安定版',
        versionBeta: 'ベータ',
        versionDevelop: '開発版',
        installNow: '今すぐインストール',
        noStable: '安定版は未提供',
        stableOnly: '安定版のみ',
        incubating: '開発中',
        noMatch: '「{query}」に一致するデバイスはありません。',
        deviceCount: '{count}台の対応デバイス',
        deviceCountFiltered: '{total}台中{count}台',
        unavailable: '利用不可',
        noBuild: 'このデバイス用の{version}ビルドはありません',
        builtOn: '{date}にコミット{commit}からビルド',
        incubatingNotice: 'このデバイスは開発中です。すべての機能が実装されているわけではありません！',
        developNotice: '開発版には互換性のない変更を含む最新の変更が含まれており、開発向けです。App Hub のアプリがまだ動作しない場合があります。',
        showDevelop: '開発版ビルドを表示',
        staleStableNotice: '現在の安定版ビルドには、最新の機能や修正の多くが含まれていません。代わりにベータビルドのインストールをおすすめします。',
        staleStableConfirm: 'それでも古い安定版ビルドをインストールする',
        loadFailed: 'デバイス情報を取得できませんでした。',
        tryAgain: '再試行',
        installLabel: '{device}用のTactility {version}',
        openPortFailed: 'シリアルポートを開けませんでした：{message}',
        installTitle: 'Tactilityをインストール',
        installSummary: '選択したデバイスに{label}をインストールします。',
        eraseFirst: '先にデバイスを消去する',
        eraseHint: '初めてインストールするときにおすすめです。デバイス上のすべてのデータが削除されます。',
        cancel: 'キャンセル',
        install: 'インストール',
        installing: 'インストール中',
        keepConnected: 'デバイスを接続したまま、このページを開いておいてください。',
        close: '閉じる',
        log: 'ログ',
        preparing: '準備中…',
        connecting: 'デバイスに接続しています…',
        connectFailed: 'デバイスに接続できませんでした。ほかのプログラムが使用していないことを確認し、BOOTボタンを押しながらもう一度お試しください。',
        wrongChip: '接続されたデバイスのチップは{chip}で、このファームウェアには対応していません。正しいデバイスを選んだか確認してください。',
        downloading: 'ファームウェアをダウンロードしています…',
        downloadFailed: '{url}をダウンロードできませんでした。インターネット接続を確認してください。',
        downloadFailedStatus: '{url}をダウンロードできませんでした（HTTP {status}）。',
        erasing: 'デバイスを消去しています。1分ほどかかることがあります…',
        installProgress: 'インストール中… {percent}%',
        restarting: 'デバイスを再起動しています…',
        complete: 'インストール完了',
        completeText: '{label}をインストールしました。デバイスを再起動しています。',
        failed: 'インストールに失敗しました',
        failedText: 'インストールに失敗しました：{message} デバイスを接続し直して、もう一度お試しください。',
    },
    ko: {
        brandSub: '웹 설치 프로그램',
        language: '언어',
        otherInstallMethods: '다른 설치 방법',
        support: '지원',
        introTitle: '기기에 Tactility 설치하기',
        introText: 'ESP32 기기를 USB로 연결하고 목록에서 선택한 다음 브라우저에서 바로 플래시하세요.',
        unsupportedBrowser: '사용 중인 브라우저는 Web Serial을 지원하지 않습니다. 데스크톱용 Chrome, Edge 또는 Opera를 사용하거나 <a href="{url}">다른 설치 방법</a>을 확인하세요.',
        insecure: '이 페이지를 HTTPS 또는 localhost에서 열었을 때만 설치할 수 있습니다.',
        chooseDevice: '기기 선택',
        searchPlaceholder: '브랜드 또는 이름으로 검색…',
        searchLabel: '브랜드 또는 이름으로 기기 검색',
        loadingDevices: '기기를 불러오는 중…',
        pickVersion: '버전을 선택하고 설치하기',
        selectDevice: '계속하려면 기기를 선택하세요.',
        version: '버전',
        versionStable: '안정',
        versionBeta: '베타',
        versionDevelop: '개발',
        installNow: '지금 설치',
        noStable: '아직 안정 버전 없음',
        stableOnly: '안정 버전만',
        incubating: '개발 중',
        noMatch: '“{query}”와(과) 일치하는 기기가 없습니다.',
        deviceCount: '지원 기기 {count}개',
        deviceCountFiltered: '기기 {total}개 중 {count}개',
        unavailable: '사용 불가',
        noBuild: '이 기기용 {version} 빌드가 없습니다',
        builtOn: '{date}에 커밋 {commit}에서 빌드됨',
        incubatingNotice: '이 기기는 개발 중입니다. 모든 기능이 구현되지 않았습니다!',
        developNotice: '개발 버전에는 호환성을 깨는 변경을 포함한 최신 변경 사항이 들어 있으며 개발용입니다. App Hub의 앱이 아직 작동하지 않을 수 있습니다.',
        showDevelop: '개발 빌드 표시',
        staleStableNotice: '현재 안정 빌드에는 최신 기능과 수정 사항이 많이 빠져 있습니다. 대신 베타 빌드를 설치하는 것을 권장합니다.',
        staleStableConfirm: '그래도 이전 안정 빌드 설치',
        loadFailed: '기기 정보를 가져오지 못했습니다.',
        tryAgain: '다시 시도',
        installLabel: '{device}용 Tactility {version}',
        openPortFailed: '시리얼 포트를 열지 못했습니다: {message}',
        installTitle: 'Tactility 설치',
        installSummary: '선택한 기기에 {label}을(를) 설치합니다.',
        eraseFirst: '먼저 기기 지우기',
        eraseHint: '처음 설치할 때 권장합니다. 기기의 모든 데이터가 삭제됩니다.',
        cancel: '취소',
        install: '설치',
        installing: '설치 중',
        keepConnected: '기기를 연결한 상태로 이 페이지를 열어 두세요.',
        close: '닫기',
        log: '로그',
        preparing: '준비 중…',
        connecting: '기기에 연결하는 중…',
        connectFailed: '기기에 연결하지 못했습니다. 다른 프로그램이 사용 중이지 않은지 확인한 다음 BOOT 버튼을 누른 채로 다시 시도하세요.',
        wrongChip: '연결된 기기의 칩은 {chip}(으)로, 이 펌웨어에서 지원하지 않습니다. 올바른 기기를 선택했는지 확인하세요.',
        downloading: '펌웨어를 다운로드하는 중…',
        downloadFailed: '{url}을(를) 다운로드하지 못했습니다. 인터넷 연결을 확인하세요.',
        downloadFailedStatus: '{url}을(를) 다운로드하지 못했습니다(HTTP {status}).',
        erasing: '기기를 지우는 중입니다. 1분 정도 걸릴 수 있습니다…',
        installProgress: '설치 중… {percent}%',
        restarting: '기기를 다시 시작하는 중…',
        complete: '설치 완료',
        completeText: '{label}이(가) 설치되었습니다. 기기가 다시 시작됩니다.',
        failed: '설치 실패',
        failedText: '설치 실패: {message} 기기를 다시 연결하고 다시 시도하세요.',
    },
    pl: {
        brandSub: 'Instalator webowy',
        language: 'Język',
        otherInstallMethods: 'Inne metody instalacji',
        support: 'Pomoc',
        introTitle: 'Zainstaluj Tactility na swoim urządzeniu',
        introText: 'Podłącz urządzenie ESP32 przez USB, wybierz je z listy i wgraj oprogramowanie bezpośrednio z przeglądarki.',
        unsupportedBrowser: 'Twoja przeglądarka nie obsługuje Web Serial. Użyj wersji desktopowej Chrome, Edge lub Opery albo sprawdź <a href="{url}">inne metody instalacji</a>.',
        insecure: 'Instalacja działa tylko wtedy, gdy ta strona jest otwarta przez HTTPS lub na localhost.',
        chooseDevice: 'Wybierz urządzenie',
        searchPlaceholder: 'Szukaj według marki lub nazwy…',
        searchLabel: 'Szukaj urządzeń według marki lub nazwy',
        loadingDevices: 'Wczytywanie urządzeń…',
        pickVersion: 'Wybierz wersję i zainstaluj',
        selectDevice: 'Wybierz urządzenie, aby kontynuować.',
        version: 'Wersja',
        versionStable: 'Stabilny',
        versionBeta: 'Beta',
        versionDevelop: 'Develop',
        installNow: 'Zainstaluj teraz',
        noStable: 'Jeszcze bez wersji Stabilny',
        stableOnly: 'Tylko Stabilny',
        incubating: 'W fazie rozwoju',
        noMatch: 'Brak urządzeń pasujących do „{query}”.',
        deviceCount: 'Obsługiwane urządzenia: {count}',
        deviceCountFiltered: 'Urządzenia: {count} z {total}',
        unavailable: 'Niedostępne',
        noBuild: 'Brak wersji {version} dla tego urządzenia',
        builtOn: 'Zbudowano {date} z commita {commit}',
        incubatingNotice: 'To urządzenie jest w fazie rozwoju. Nie jest w pełni zaimplementowane!',
        developNotice: 'Develop zawiera najnowsze zmiany, także niekompatybilne, i jest przeznaczony do rozwoju. Aplikacje z App Hub mogą jeszcze z nim nie działać.',
        showDevelop: 'Pokaż wersje Develop',
        staleStableNotice: 'W wersji Stabilny brakuje obecnie wielu najnowszych funkcji i poprawek. Zalecamy zainstalowanie wersji Beta.',
        staleStableConfirm: 'Mimo to zainstaluj starą wersję Stabilny',
        loadFailed: 'Nie udało się pobrać informacji o urządzeniach.',
        tryAgain: 'Spróbuj ponownie',
        installLabel: 'Tactility {version} dla {device}',
        openPortFailed: 'Nie udało się otworzyć portu szeregowego: {message}',
        installTitle: 'Instalacja Tactility',
        installSummary: '{label} zostanie zainstalowane na wybranym urządzeniu.',
        eraseFirst: 'Najpierw wyczyść urządzenie',
        eraseHint: 'Zalecane przy pierwszej instalacji. Usuwa wszystkie dane z urządzenia.',
        cancel: 'Anuluj',
        install: 'Zainstaluj',
        installing: 'Instalowanie',
        keepConnected: 'Nie odłączaj urządzenia i nie zamykaj tej strony.',
        close: 'Zamknij',
        log: 'Dziennik',
        preparing: 'Przygotowywanie…',
        connecting: 'Łączenie z urządzeniem…',
        connectFailed: 'Nie udało się połączyć z urządzeniem. Upewnij się, że żaden inny program go nie używa, a następnie spróbuj ponownie, przytrzymując przycisk BOOT.',
        wrongChip: 'Podłączone urządzenie ma układ {chip}, którego to oprogramowanie nie obsługuje. Sprawdź, czy wybrano właściwe urządzenie.',
        downloading: 'Pobieranie oprogramowania…',
        downloadFailed: 'Nie udało się pobrać {url}. Sprawdź połączenie z internetem.',
        downloadFailedStatus: 'Nie udało się pobrać {url} (HTTP {status}).',
        erasing: 'Czyszczenie urządzenia. Może to potrwać około minuty…',
        installProgress: 'Instalowanie… {percent}%',
        restarting: 'Ponowne uruchamianie urządzenia…',
        complete: 'Instalacja zakończona',
        completeText: '{label} zostało zainstalowane. Urządzenie uruchamia się ponownie.',
        failed: 'Instalacja nie powiodła się',
        failedText: 'Instalacja nie powiodła się: {message} Podłącz urządzenie ponownie i spróbuj jeszcze raz.',
    },
    pt: {
        brandSub: 'Instalador web',
        language: 'Idioma',
        otherInstallMethods: 'Outros métodos de instalação',
        support: 'Suporte',
        introTitle: 'Instale o Tactility no seu dispositivo',
        introText: 'Conecte o seu dispositivo ESP32 via USB, escolha-o na lista e grave o firmware diretamente pelo navegador.',
        unsupportedBrowser: 'O seu navegador não é compatível com Web Serial. Use uma versão para desktop do Chrome, Edge ou Opera, ou consulte os <a href="{url}">outros métodos de instalação</a>.',
        insecure: 'A instalação só funciona quando esta página é aberta via HTTPS ou em localhost.',
        chooseDevice: 'Escolha o seu dispositivo',
        searchPlaceholder: 'Pesquisar por marca ou nome…',
        searchLabel: 'Pesquisar dispositivos por marca ou nome',
        loadingDevices: 'Carregando dispositivos…',
        pickVersion: 'Escolha uma versão e instale',
        selectDevice: 'Selecione um dispositivo para continuar.',
        version: 'Versão',
        versionStable: 'Estável',
        versionBeta: 'Beta',
        versionDevelop: 'Develop',
        installNow: 'Instalar agora',
        noStable: 'Ainda não na Estável',
        stableOnly: 'Apenas Estável',
        incubating: 'Em desenvolvimento',
        noMatch: 'Nenhum dispositivo corresponde a “{query}”.',
        deviceCount: '{count} dispositivos compatíveis',
        deviceCountFiltered: '{count} de {total} dispositivos',
        unavailable: 'Indisponível',
        noBuild: 'Não há versão {version} para este dispositivo',
        builtOn: 'Compilado em {date} a partir do commit {commit}',
        incubatingNotice: 'Este dispositivo está em desenvolvimento. Não está totalmente implementado!',
        developNotice: 'A Develop tem as alterações mais recentes, incluindo alterações incompatíveis, e é destinada ao desenvolvimento. Os apps do App Hub podem ainda não funcionar com ela.',
        showDevelop: 'Mostrar versões Develop',
        staleStableNotice: 'A versão Estável não tem atualmente muitos dos recursos e correções mais recentes. Recomenda-se instalar a versão Beta.',
        staleStableConfirm: 'Instalar a versão Estável antiga mesmo assim',
        loadFailed: 'Não foi possível obter as informações dos dispositivos.',
        tryAgain: 'Tentar novamente',
        installLabel: 'Tactility {version} para {device}',
        openPortFailed: 'Não foi possível abrir a porta serial: {message}',
        installTitle: 'Instalar o Tactility',
        installSummary: '{label} será instalado no dispositivo selecionado.',
        eraseFirst: 'Apagar o dispositivo primeiro',
        eraseHint: 'Recomendado na primeira instalação. Apaga todos os dados do dispositivo.',
        cancel: 'Cancelar',
        install: 'Instalar',
        installing: 'Instalando',
        keepConnected: 'Mantenha o dispositivo conectado e esta página aberta.',
        close: 'Fechar',
        log: 'Registro',
        preparing: 'Preparando…',
        connecting: 'Conectando ao dispositivo…',
        connectFailed: 'Não foi possível conectar ao dispositivo. Verifique se nenhum outro programa o está usando e tente novamente segurando o botão BOOT.',
        wrongChip: 'O dispositivo conectado tem um chip {chip}, que este firmware não suporta. Verifique se você selecionou o dispositivo certo.',
        downloading: 'Baixando o firmware…',
        downloadFailed: 'Não foi possível baixar {url}. Verifique a sua conexão com a internet.',
        downloadFailedStatus: 'Não foi possível baixar {url} (HTTP {status}).',
        erasing: 'Apagando o dispositivo. Isso pode levar um minuto…',
        installProgress: 'Instalando… {percent}%',
        restarting: 'Reiniciando o dispositivo…',
        complete: 'Instalação concluída',
        completeText: '{label} foi instalado. O seu dispositivo está reiniciando.',
        failed: 'Falha na instalação',
        failedText: 'Falha na instalação: {message} Reconecte o dispositivo e tente novamente.',
    },
    zh: {
        brandSub: '网页安装器',
        language: '语言',
        otherInstallMethods: '其他安装方式',
        support: '支持',
        introTitle: '在你的设备上安装 Tactility',
        introText: '通过 USB 连接你的 ESP32 设备，从列表中选择它，直接在浏览器中烧录。',
        unsupportedBrowser: '你的浏览器不支持 Web Serial。请使用桌面版 Chrome、Edge 或 Opera，或查看<a href="{url}">其他安装方式</a>。',
        insecure: '只有通过 HTTPS 或在 localhost 上打开此页面时才能安装。',
        chooseDevice: '选择你的设备',
        searchPlaceholder: '按品牌或名称搜索…',
        searchLabel: '按品牌或名称搜索设备',
        loadingDevices: '正在加载设备…',
        pickVersion: '选择版本并安装',
        selectDevice: '请选择一个设备以继续。',
        version: '版本',
        versionStable: '稳定版',
        versionBeta: '测试版',
        versionDevelop: '开发版',
        installNow: '立即安装',
        noStable: '暂无稳定版',
        stableOnly: '仅稳定版',
        incubating: '开发中',
        noMatch: '没有与“{query}”匹配的设备。',
        deviceCount: '支持 {count} 款设备',
        deviceCountFiltered: '{count} / {total} 款设备',
        unavailable: '不可用',
        noBuild: '此设备没有{version}构建',
        builtOn: '构建于 {date}，提交 {commit}',
        incubatingNotice: '此设备仍在开发中，功能尚未完全实现！',
        developNotice: '开发版包含最新的更改（包括不兼容的更改），用于开发。App Hub 中的应用可能尚不支持。',
        showDevelop: '显示开发版',
        staleStableNotice: '稳定版目前缺少许多最新的功能和修复。建议改为安装测试版。',
        staleStableConfirm: '仍然安装旧的稳定版',
        loadFailed: '无法获取设备信息。',
        tryAgain: '重试',
        installLabel: '适用于 {device} 的 Tactility {version}',
        openPortFailed: '无法打开串口：{message}',
        installTitle: '安装 Tactility',
        installSummary: '将在你选择的设备上安装{label}。',
        eraseFirst: '先擦除设备',
        eraseHint: '首次安装时推荐。会删除设备上的所有数据。',
        cancel: '取消',
        install: '安装',
        installing: '正在安装',
        keepConnected: '请保持设备连接，不要关闭此页面。',
        close: '关闭',
        log: '日志',
        preparing: '正在准备…',
        connecting: '正在连接设备…',
        connectFailed: '无法连接设备。请确认没有其他程序正在使用它，然后按住 BOOT 键重试。',
        wrongChip: '连接的设备使用 {chip} 芯片，此固件不支持。请检查是否选择了正确的设备。',
        downloading: '正在下载固件…',
        downloadFailed: '无法下载 {url}。请检查网络连接。',
        downloadFailedStatus: '无法下载 {url}（HTTP {status}）。',
        erasing: '正在擦除设备，可能需要一分钟…',
        installProgress: '正在安装… {percent}%',
        restarting: '正在重启设备…',
        complete: '安装完成',
        completeText: '{label}已安装，设备正在重启。',
        failed: '安装失败',
        failedText: '安装失败：{message} 请重新连接设备后重试。',
    },
    'zh-tw': {
        brandSub: '網頁安裝程式',
        language: '語言',
        otherInstallMethods: '其他安裝方式',
        support: '支援',
        introTitle: '在你的裝置上安裝 Tactility',
        introText: '透過 USB 連接你的 ESP32 裝置，從清單中選擇它，直接在瀏覽器中燒錄。',
        unsupportedBrowser: '你的瀏覽器不支援 Web Serial。請使用桌面版 Chrome、Edge 或 Opera，或查看<a href="{url}">其他安裝方式</a>。',
        insecure: '只有透過 HTTPS 或在 localhost 上開啟此頁面時才能安裝。',
        chooseDevice: '選擇你的裝置',
        searchPlaceholder: '依品牌或名稱搜尋…',
        searchLabel: '依品牌或名稱搜尋裝置',
        loadingDevices: '正在載入裝置…',
        pickVersion: '選擇版本並安裝',
        selectDevice: '請選擇一個裝置以繼續。',
        version: '版本',
        versionStable: '穩定版',
        versionBeta: '測試版',
        versionDevelop: '開發版',
        installNow: '立即安裝',
        noStable: '尚無穩定版',
        stableOnly: '僅穩定版',
        incubating: '開發中',
        noMatch: '沒有符合「{query}」的裝置。',
        deviceCount: '支援 {count} 款裝置',
        deviceCountFiltered: '{count} / {total} 款裝置',
        unavailable: '無法使用',
        noBuild: '此裝置沒有{version}組建',
        builtOn: '組建於 {date}，提交 {commit}',
        incubatingNotice: '此裝置仍在開發中，功能尚未完全實作！',
        developNotice: '開發版包含最新的變更（包括不相容的變更），供開發使用。App Hub 中的應用程式可能尚未支援。',
        showDevelop: '顯示開發版',
        staleStableNotice: '穩定版目前缺少許多最新的功能和修正。建議改為安裝測試版。',
        staleStableConfirm: '仍要安裝舊的穩定版',
        loadFailed: '無法取得裝置資訊。',
        tryAgain: '重試',
        installLabel: '適用於 {device} 的 Tactility {version}',
        openPortFailed: '無法開啟序列埠：{message}',
        installTitle: '安裝 Tactility',
        installSummary: '將在你選擇的裝置上安裝{label}。',
        eraseFirst: '先清除裝置',
        eraseHint: '首次安裝時建議使用。會刪除裝置上的所有資料。',
        cancel: '取消',
        install: '安裝',
        installing: '正在安裝',
        keepConnected: '請保持裝置連接，不要關閉此頁面。',
        close: '關閉',
        log: '記錄',
        preparing: '正在準備…',
        connecting: '正在連接裝置…',
        connectFailed: '無法連接裝置。請確認沒有其他程式正在使用它，然後按住 BOOT 鍵重試。',
        wrongChip: '連接的裝置使用 {chip} 晶片，此韌體不支援。請檢查是否選擇了正確的裝置。',
        downloading: '正在下載韌體…',
        downloadFailed: '無法下載 {url}。請檢查網路連線。',
        downloadFailedStatus: '無法下載 {url}（HTTP {status}）。',
        erasing: '正在清除裝置，可能需要一分鐘…',
        installProgress: '正在安裝… {percent}%',
        restarting: '正在重新啟動裝置…',
        complete: '安裝完成',
        completeText: '{label}已安裝，裝置正在重新啟動。',
        failed: '安裝失敗',
        failedText: '安裝失敗：{message} 請重新連接裝置後重試。',
    },
    tr: {
        brandSub: 'Web Yükleyici',
        language: 'Dil',
        otherInstallMethods: 'Diğer yükleme yöntemleri',
        support: 'Destek',
        introTitle: 'Tactility’yi cihazınıza yükleyin',
        introText: 'ESP32 cihazınızı USB ile bağlayın, listeden seçin ve doğrudan tarayıcıdan yükleyin.',
        unsupportedBrowser: 'Tarayıcınız Web Serial’ı desteklemiyor. Chrome, Edge veya Opera’nın masaüstü sürümünü kullanın ya da <a href="{url}">diğer yükleme yöntemlerine</a> bakın.',
        insecure: 'Yükleme yalnızca bu sayfa HTTPS üzerinden veya localhost’ta açıldığında çalışır.',
        chooseDevice: 'Cihazınızı seçin',
        searchPlaceholder: 'Marka veya ada göre arayın…',
        searchLabel: 'Cihazları marka veya ada göre arayın',
        loadingDevices: 'Cihazlar yükleniyor…',
        pickVersion: 'Sürüm seçin ve yükleyin',
        selectDevice: 'Devam etmek için bir cihaz seçin.',
        version: 'Sürüm',
        versionStable: 'Kararlı',
        versionBeta: 'Beta',
        versionDevelop: 'Develop',
        installNow: 'Şimdi yükle',
        noStable: 'Henüz Kararlı sürümü yok',
        stableOnly: 'Yalnızca Kararlı',
        incubating: 'Geliştiriliyor',
        noMatch: '“{query}” ile eşleşen cihaz yok.',
        deviceCount: '{count} desteklenen cihaz',
        deviceCountFiltered: '{count} / {total} cihaz',
        unavailable: 'Kullanılamıyor',
        noBuild: 'Bu cihaz için {version} sürümü yok',
        builtOn: 'Derleme tarihi: {date}, commit: {commit}',
        incubatingNotice: 'Bu cihazın desteği hâlâ geliştiriliyor ve henüz tamamlanmadı!',
        developNotice: 'Develop, uyumluluğu bozanlar da dahil olmak üzere en son değişiklikleri içerir ve geliştirme amaçlıdır. App Hub’daki uygulamalar henüz bu sürümle çalışmayabilir.',
        showDevelop: 'Develop sürümlerini göster',
        staleStableNotice: 'Kararlı sürümde şu anda en yeni özelliklerin ve düzeltmelerin birçoğu bulunmuyor. Bunun yerine Beta sürümünü yüklemeniz önerilir.',
        staleStableConfirm: 'Yine de eski Kararlı sürümü yükle',
        loadFailed: 'Cihaz bilgileri alınamadı.',
        tryAgain: 'Tekrar dene',
        installLabel: '{device} için Tactility {version}',
        openPortFailed: 'Seri bağlantı noktası açılamadı: {message}',
        installTitle: 'Tactility’yi yükle',
        installSummary: 'Seçtiğiniz cihaza yüklenecek sürüm: {label}.',
        eraseFirst: 'Önce cihazı sil',
        eraseHint: 'İlk yüklemede önerilir. Cihazdaki tüm verileri siler.',
        cancel: 'İptal',
        install: 'Yükle',
        installing: 'Yükleniyor',
        keepConnected: 'Cihazın bağlantısını kesmeyin ve bu sayfayı açık tutun.',
        close: 'Kapat',
        log: 'Günlük',
        preparing: 'Hazırlanıyor…',
        connecting: 'Cihaza bağlanılıyor…',
        connectFailed: 'Cihaza bağlanılamadı. Başka bir programın cihazı kullanmadığından emin olun, ardından BOOT düğmesini basılı tutarak tekrar deneyin.',
        wrongChip: 'Bağlı cihazda, bu donanım yazılımının desteklemediği bir {chip} çipi var. Doğru cihazı seçip seçmediğinizi kontrol edin.',
        downloading: 'Donanım yazılımı indiriliyor…',
        downloadFailed: '{url} indirilemedi. İnternet bağlantınızı kontrol edin.',
        downloadFailedStatus: '{url} indirilemedi (HTTP {status}).',
        erasing: 'Cihaz siliniyor. Bu işlem bir dakika kadar sürebilir…',
        installProgress: 'Yükleniyor… %{percent}',
        restarting: 'Cihaz yeniden başlatılıyor…',
        complete: 'Yükleme tamamlandı',
        completeText: '{label} yüklendi. Cihaz yeniden başlatılıyor.',
        failed: 'Yükleme başarısız oldu',
        failedText: 'Yükleme başarısız oldu: {message} Cihazı yeniden bağlayıp tekrar deneyin.',
    },
};

function isAvailable(code) {
    return LANGUAGES.some((language) => language.code === code);
}

// Chinese written in Traditional characters: Taiwan, Hong Kong, Macau, or explicitly marked as Hant
const TRADITIONAL_CHINESE = /^zh-(hant|tw|hk|mo)(-|$)/;

/** "de-AT" -> "de", "zh-Hant-HK" -> "zh-tw", "zh-CN" -> "zh", or null when the site has no such language */
function toAvailable(tag) {
    const lower = String(tag || '').toLowerCase();
    if (TRADITIONAL_CHINESE.test(lower)) {
        return 'zh-tw';
    }
    const code = lower.split('-')[0];
    return isAvailable(code) ? code : null;
}

function getStoredLanguage() {
    try {
        return toAvailable(localStorage.getItem(STORAGE_KEY));
    } catch (error) {
        return null;
    }
}

function detectLanguage() {
    const fromPath = location.pathname.split('/')[1];
    if (isAvailable(fromPath)) {
        return fromPath;
    }
    const fromUrl = toAvailable(new URLSearchParams(location.search).get('lang'));
    if (fromUrl) {
        return fromUrl;
    }
    const stored = getStoredLanguage();
    if (stored) {
        return stored;
    }
    for (const tag of navigator.languages || [navigator.language]) {
        const code = toAvailable(tag);
        if (code) {
            return code;
        }
    }
    return 'en';
}

/** Show the language in the URL: / or /<language>/, without ?lang= and keeping other parameters and the hash */
function updateUrl() {
    const url = new URL(location.href);
    url.pathname = current === 'en' ? '/' : `/${current}/`;
    url.searchParams.delete('lang');
    if (url.href !== location.href) {
        history.replaceState(null, '', url);
    }
}

let current = detectLanguage();
updateUrl();

export function getLanguage() {
    return current;
}

/** Locale for formatting dates and numbers, e.g. "zh-CN" */
export function getLocale() {
    return LANGUAGES.find((language) => language.code === current).htmlLang;
}

/**
 * Locale for formatting dates and times: the visitor's own regional format, e.g. "en-GB" or "nl-BE" on the English page.
 * The first of the browser's preferred languages that matches the page's language, else the first one.
 */
export function getFormattingLocale() {
    const tags = (navigator.languages || [navigator.language]).filter(Boolean);
    return tags.find((tag) => toAvailable(tag) === current) || tags[0] || getLocale();
}

export function t(key, values = {}) {
    const text = STRINGS[current][key] ?? STRINGS.en[key] ?? key;
    return text.replace(/\{(\w+)\}/g, (match, name) => (name in values ? String(values[name]) : match));
}

/**
 * A page of tactilityproject.org in the current language, e.g. websiteUrl("/installing/").
 * English for languages the website doesn't have ("website": false in languages.json).
 */
export function websiteUrl(path) {
    const { website } = LANGUAGES.find((language) => language.code === current);
    return current === 'en' || website === false ? `${WEBSITE}${path}` : `${WEBSITE}/${current}${path}`;
}

/**
 * Translate the static page: elements with data-i18n (text), data-i18n-html (markup with an {url}
 * from data-i18n-url), data-i18n-placeholder and data-i18n-aria-label, and links with data-website-path.
 */
export function translatePage() {
    document.documentElement.lang = getLocale();
    const { title, description } = LANGUAGES.find((language) => language.code === current);
    document.title = title;
    for (const meta of document.querySelectorAll('meta[name="description"], meta[property="og:description"]')) {
        meta.content = description;
    }
    document.querySelector('meta[property="og:title"]').content = title;
    document.querySelector('meta[property="og:locale"]').content = getLocale().replace('-', '_');
    for (const element of document.querySelectorAll('[data-i18n]')) {
        element.textContent = t(element.dataset.i18n);
    }
    for (const element of document.querySelectorAll('[data-i18n-html]')) {
        element.innerHTML = t(element.dataset.i18nHtml, { url: websiteUrl(element.dataset.i18nUrl || '/') });
    }
    for (const element of document.querySelectorAll('[data-i18n-placeholder]')) {
        element.placeholder = t(element.dataset.i18nPlaceholder);
    }
    for (const element of document.querySelectorAll('[data-i18n-aria-label]')) {
        element.setAttribute('aria-label', t(element.dataset.i18nAriaLabel));
    }
    for (const link of document.querySelectorAll('[data-website-path]')) {
        link.href = websiteUrl(link.dataset.websitePath);
    }
}

/** Fill the language menu and switch languages when the visitor picks one. */
export function initLanguageMenu(select, onChange) {
    for (const language of LANGUAGES) {
        const option = document.createElement('option');
        option.value = language.code;
        option.lang = language.htmlLang;
        option.textContent = language.name;
        select.append(option);
    }
    select.value = current;
    select.addEventListener('change', () => {
        current = select.value;
        try {
            localStorage.setItem(STORAGE_KEY, current);
        } catch (error) {
            // Not remembered, e.g. in a private window
        }
        updateUrl();
        translatePage();
        onChange();
    });
}
