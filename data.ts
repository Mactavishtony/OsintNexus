import { OsintNode } from './types';

export const osintData: OsintNode = {
  id: 'root',
  name: 'OSINT Framework',
  type: 'category',
  children: [
    {
      id: 'username',
      name: 'Username',
      type: 'category',
      icon: 'User',
      description: 'Tools to search for usernames across multiple platforms.',
      children: [
        {
          id: 'username-search-engines',
          name: 'Username Search Engines',
          type: 'category',
          children: [
            { id: 'namechk', name: 'Namechk', type: 'tool', url: 'https://namechk.com/', description: 'Check username availability across hundreds of sites.' },
            { id: 'whatsmyname', name: 'WhatsMyName', type: 'tool', url: 'https://whatsmyname.app/', description: 'High quality username enumeration tool.' },
            { id: 'sherlock', name: 'Sherlock', type: 'tool', url: 'https://github.com/sherlock-project/sherlock', description: 'Powerful CLI tool to hunt down social media accounts.' },
            { id: 'knowem', name: 'KnowEm', type: 'tool', url: 'https://knowem.com/' },
            { id: 'usersearch', name: 'UserSearch.org', type: 'tool', url: 'https://usersearch.org/' },
            { id: 'instant-username', name: 'Instant Username', type: 'tool', url: 'https://instantusername.com/' }
          ]
        },
        {
          id: 'specific-sites',
          name: 'Specific Sites',
          type: 'category',
          children: [
            { id: 'amazon-user', name: 'Amazon', type: 'tool', url: 'https://www.amazon.com/gp/profile/' },
            { id: 'github-user', name: 'Github', type: 'tool', url: 'https://github.com/' },
            { id: 'tinder-user', name: 'Tinder', type: 'tool', url: 'https://www.cheaterbuster.net/' },
            { id: 'keybase', name: 'Keybase', type: 'tool', url: 'https://keybase.io/' },
            { id: 'gravatar', name: 'Gravatar', type: 'tool', url: 'https://en.gravatar.com/site/check/' }
          ]
        }
      ]
    },
    {
      id: 'email-address',
      name: 'Email Address',
      type: 'category',
      icon: 'Mail',
      description: 'Investigate email addresses, find leaks, and verify existence.',
      children: [
        {
          id: 'email-search',
          name: 'Email Search',
          type: 'category',
          children: [
            { id: 'hunter', name: 'Hunter.io', type: 'tool', url: 'https://hunter.io/', description: 'Find professional email addresses.' },
            { id: 'skymem', name: 'Skymem', type: 'tool', url: 'http://www.skymem.info/' },
            { id: 'email-format', name: 'Email Format', type: 'tool', url: 'https://www.email-format.com/' },
            { id: 'voilanorbert', name: 'VoilaNorbert', type: 'tool', url: 'https://www.voilanorbert.com/' },
            { id: 'anymailfinder', name: 'AnyMailFinder', type: 'tool', url: 'https://anymailfinder.com/' }
          ]
        },
        {
          id: 'email-verification',
          name: 'Verification',
          type: 'category',
          children: [
            { id: 'mail-tester', name: 'Mail Tester', type: 'tool', url: 'http://mailtester.com/' },
            { id: 'verify-email', name: 'Verify Email', type: 'tool', url: 'https://verify-email.org/' },
            { id: 'neverbounce', name: 'NeverBounce', type: 'tool', url: 'https://neverbounce.com/' },
            { id: 'zerobounce', name: 'ZeroBounce', type: 'tool', url: 'https://www.zerobounce.net/free-email-verifier/' }
          ]
        },
        {
          id: 'breach-data',
          name: 'Breach Data',
          type: 'category',
          children: [
            { id: 'hibp', name: 'Have I Been Pwned', type: 'tool', url: 'https://haveibeenpwned.com/', description: 'Check if your email or phone is in a data breach.' },
            { id: 'dehashed', name: 'DeHashed', type: 'tool', url: 'https://dehashed.com/', description: 'Search for leaked credentials.' },
            { id: 'breachdirectory', name: 'BreachDirectory', type: 'tool', url: 'https://breachdirectory.org/' },
            { id: 'intelligencex', name: 'IntelligenceX', type: 'tool', url: 'https://intelx.io/' },
            { id: 'leakcheck', name: 'LeakCheck', type: 'tool', url: 'https://leakcheck.io/' }
          ]
        }
      ]
    },
    {
      id: 'domain-name',
      name: 'Domain Name',
      type: 'category',
      icon: 'Globe',
      description: 'Research domain registration, DNS records, and subdomains.',
      children: [
        {
          id: 'whois-records',
          name: 'Whois Records',
          type: 'category',
          children: [
            { id: 'whois', name: 'Whois.com', type: 'tool', url: 'https://www.whois.com/' },
            { id: 'domaintools', name: 'DomainTools', type: 'tool', url: 'https://research.domaintools.com/' },
            { id: 'whoxy', name: 'Whoxy', type: 'tool', url: 'https://www.whoxy.com/' },
            { id: 'icann', name: 'ICANN Lookup', type: 'tool', url: 'https://lookup.icann.org/' }
          ]
        },
        {
          id: 'subdomains',
          name: 'Subdomains',
          type: 'category',
          children: [
            { id: 'virustotal-domain', name: 'VirusTotal', type: 'tool', url: 'https://www.virustotal.com/' },
            { id: 'pentest-tools-sub', name: 'Pentest-Tools', type: 'tool', url: 'https://pentest-tools.com/information-gathering/find-subdomains-of-domain' },
            { id: 'crtsh', name: 'crt.sh', type: 'tool', url: 'https://crt.sh/', description: 'Certificate Search' },
            { id: 'sublist3r', name: 'Sublist3r', type: 'tool', url: 'https://github.com/aboul3la/Sublist3r' },
            { id: 'securitytrails', name: 'SecurityTrails', type: 'tool', url: 'https://securitytrails.com/' }
          ]
        },
        {
          id: 'dns-records',
          name: 'DNS Records',
          type: 'category',
          children: [
            { id: 'dnsdumpster', name: 'DNSDumpster', type: 'tool', url: 'https://dnsdumpster.com/', description: 'DNS reconnaissance tool.' },
            { id: 'viewdns', name: 'ViewDNS', type: 'tool', url: 'https://viewdns.info/' },
            { id: 'mxtoolbox', name: 'MXToolbox', type: 'tool', url: 'https://mxtoolbox.com/' },
            { id: 'dnslytics', name: 'DNSlytics', type: 'tool', url: 'https://dnslytics.com/' }
          ]
        },
        {
          id: 'url-scanners',
          name: 'URL Scanners',
          type: 'category',
          children: [
            { id: 'urlscan', name: 'urlscan.io', type: 'tool', url: 'https://urlscan.io/' },
            { id: 'browserling', name: 'Browserling', type: 'tool', url: 'https://www.browserling.com/' }
          ]
        }
      ]
    },
    {
      id: 'ip-address',
      name: 'IP Address',
      type: 'category',
      icon: 'Network',
      description: 'Geolocation, reputation, and port scanning for IP addresses.',
      children: [
        {
          id: 'geolocation',
          name: 'Geolocation',
          type: 'category',
          children: [
            { id: 'iplocation', name: 'IP Location', type: 'tool', url: 'https://www.iplocation.net/' },
            { id: 'maxmind', name: 'MaxMind Demo', type: 'tool', url: 'https://www.maxmind.com/en/geoip-demo' },
            { id: 'ip2location', name: 'IP2Location', type: 'tool', url: 'https://www.ip2location.com/demo' },
            { id: 'db-ip', name: 'DB-IP', type: 'tool', url: 'https://db-ip.com/' }
          ]
        },
        {
          id: 'ip-reputation',
          name: 'Reputation / Blacklists',
          type: 'category',
          children: [
            { id: 'abuseipdb', name: 'AbuseIPDB', type: 'tool', url: 'https://www.abuseipdb.com/' },
            { id: 'talos', name: 'Cisco Talos', type: 'tool', url: 'https://talosintelligence.com/' },
            { id: 'spamhaus', name: 'Spamhaus', type: 'tool', url: 'https://www.spamhaus.org/lookup/' },
            { id: 'greynoise', name: 'GreyNoise', type: 'tool', url: 'https://viz.greynoise.io/' }
          ]
        },
        {
          id: 'port-scanning',
          name: 'Port Scanning / IoT',
          type: 'category',
          children: [
            { id: 'shodan', name: 'Shodan', type: 'tool', url: 'https://www.shodan.io/', description: 'Search engine for Internet-connected devices.' },
            { id: 'censys', name: 'Censys', type: 'tool', url: 'https://censys.io/' },
            { id: 'zoomeye', name: 'ZoomEye', type: 'tool', url: 'https://www.zoomeye.org/' }
          ]
        }
      ]
    },
    {
      id: 'social-media',
      name: 'Social Media',
      type: 'category',
      icon: 'Share2',
      description: 'Tools for Facebook, Twitter, Instagram, LinkedIn and more.',
      children: [
        {
          id: 'facebook',
          name: 'Facebook',
          type: 'category',
          children: [
            { id: 'sowdust', name: 'Sowdust', type: 'tool', url: 'https://sowdust.github.io/fb-search/' },
            { id: 'whopostedwhat', name: 'Who Posted What', type: 'tool', url: 'https://whopostedwhat.com/' },
            { id: 'lookup-id', name: 'Lookup-ID', type: 'tool', url: 'https://lookup-id.com/' }
          ]
        },
        {
          id: 'twitter',
          name: 'Twitter / X',
          type: 'category',
          children: [
            { id: 'tweetbeaver', name: 'TweetBeaver', type: 'tool', url: 'https://tweetbeaver.com/' },
            { id: 'twitter-advanced', name: 'Advanced Search', type: 'tool', url: 'https://twitter.com/search-advanced' },
            { id: 'shadowban', name: 'Shadowban Check', type: 'tool', url: 'https://shadowban.yuzurisa.com/' },
            { id: 'tweetdeck', name: 'TweetDeck', type: 'tool', url: 'https://tweetdeck.twitter.com/' }
          ]
        },
        {
          id: 'linkedin',
          name: 'LinkedIn',
          type: 'category',
          children: [
             { id: 'google-linkedin', name: 'Google CSE LinkedIn', type: 'tool', url: 'https://cse.google.com/cse?cx=000470283359648602685:ipw-g_k33b0' },
             { id: 'rocketreach', name: 'RocketReach', type: 'tool', url: 'https://rocketreach.co/' }
          ]
        },
        {
          id: 'instagram',
          name: 'Instagram',
          type: 'category',
          children: [
            { id: 'picuki', name: 'Picuki', type: 'tool', url: 'https://www.picuki.com/' },
            { id: 'imginn', name: 'Imginn', type: 'tool', url: 'https://imginn.com/' },
            { id: 'instadp', name: 'InstaDP', type: 'tool', url: 'https://www.instadp.com/' }
          ]
        },
        {
          id: 'reddit',
          name: 'Reddit',
          type: 'category',
          children: [
            { id: 'reddit-search', name: 'Reddit Search', type: 'tool', url: 'https://redditsearch.io/' },
            { id: 'reveddit', name: 'Reveddit', type: 'tool', url: 'https://www.reveddit.com/', description: 'View deleted content.' },
            { id: 'subreddit-stats', name: 'Subreddit Stats', type: 'tool', url: 'https://subredditstats.com/' }
          ]
        },
        {
          id: 'tiktok',
          name: 'TikTok',
          type: 'category',
          children: [
            { id: 'urlebird', name: 'Urlebird', type: 'tool', url: 'https://urlebird.com/' },
            { id: 'tiktok-downloader', name: 'TikTok Downloader', type: 'tool', url: 'https://snaptik.app/' }
          ]
        }
      ]
    },
    {
      id: 'telephone',
      name: 'Telephone Numbers',
      type: 'category',
      icon: 'Phone',
      description: 'Reverse phone lookups and carrier information.',
      children: [
        { id: 'truecaller', name: 'TrueCaller', type: 'tool', url: 'https://www.truecaller.com/' },
        { id: 'callerid-test', name: 'CallerID Test', type: 'tool', url: 'https://calleridtest.com/' },
        { id: 'spy-dialer', name: 'Spy Dialer', type: 'tool', url: 'https://www.spydialer.com/' },
        { id: 'phone-validator', name: 'Phone Validator', type: 'tool', url: 'https://www.phonevalidator.com/' },
        { id: 'free-carrier', name: 'Free Carrier Lookup', type: 'tool', url: 'https://freecarrierlookup.com/' }
      ]
    },
    {
      id: 'instant-messaging',
      name: 'Instant Messaging',
      type: 'category',
      icon: 'MessageCircle',
      children: [
        {
          id: 'telegram',
          name: 'Telegram',
          type: 'category',
          children: [
             { id: 'telegago', name: 'Telegago', type: 'tool', url: 'https://cse.google.com/cse?cx=004802302452923733316:moj69k5lqlu' },
             { id: 'tgstat', name: 'TGStat', type: 'tool', url: 'https://tgstat.com/' },
             { id: 'telemetr', name: 'Telemetr', type: 'tool', url: 'https://telemetr.io/en/channels' }
          ]
        },
        {
          id: 'skype',
          name: 'Skype',
          type: 'category',
          children: [
            { id: 'skypli', name: 'Skypli', type: 'tool', url: 'https://www.skypli.com/' }
          ]
        },
        {
          id: 'whatsapp',
          name: 'WhatsApp',
          type: 'category',
          children: [
            { id: 'wa-check', name: 'WhatsApp Check', type: 'tool', url: 'https://api.whatsapp.com/send?phone=NUMBER' }
          ]
        }
      ]
    },
    {
      id: 'public-records',
      name: 'Public Records',
      type: 'category',
      icon: 'FileText',
      description: 'Government records, voting registers, and people search.',
      children: [
         {
            id: 'people-search',
            name: 'People Search',
            type: 'category',
            children: [
              { id: 'fastpeoplesearch', name: 'FastPeopleSearch', type: 'tool', url: 'https://www.fastpeoplesearch.com/' },
              { id: 'truepeoplesearch', name: 'TruePeopleSearch', type: 'tool', url: 'https://www.truepeoplesearch.com/' },
              { id: 'whitepages', name: 'Whitepages', type: 'tool', url: 'https://www.whitepages.com/' },
              { id: 'zabasearch', name: 'ZabaSearch', type: 'tool', url: 'https://www.zabasearch.com/' },
              { id: 'familytreenow', name: 'FamilyTreeNow', type: 'tool', url: 'https://www.familytreenow.com/' }
            ]
         },
         {
            id: 'gov-records',
            name: 'Government Records',
            type: 'category',
            children: [
              { id: 'brb-publications', name: 'BRB Publications', type: 'tool', url: 'https://www.brbpublications.com/freeresources/pubrecs.aspx' },
              { id: 'blackbook', name: 'Black Book Online', type: 'tool', url: 'http://www.blackbookonline.info/' },
              { id: 'judyrecords', name: 'JudyRecords', type: 'tool', url: 'https://www.judyrecords.com/' }
            ]
         }
      ]
    },
    {
      id: 'business',
      name: 'Business Records',
      type: 'category',
      icon: 'Briefcase',
      description: 'Corporate registration, filings, and annual reports.',
      children: [
        { id: 'opencorporates', name: 'OpenCorporates', type: 'tool', url: 'https://opencorporates.com/', description: 'The largest open database of companies in the world.' },
        { id: 'companies-house', name: 'Companies House (UK)', type: 'tool', url: 'https://www.gov.uk/get-information-about-a-company' },
        { id: 'sec-edgar', name: 'SEC EDGAR (US)', type: 'tool', url: 'https://www.sec.gov/edgar/searchedgar/companysearch.html' },
        { id: 'crunchbase', name: 'Crunchbase', type: 'tool', url: 'https://www.crunchbase.com/' },
        { id: 'aihit', name: 'AIHIT', type: 'tool', url: 'https://www.aihitdata.com/' }
      ]
    },
    {
      id: 'images-videos',
      name: 'Images / Video',
      type: 'category',
      icon: 'Image',
      description: 'Reverse image search and metadata analysis.',
      children: [
        {
          id: 'reverse-image',
          name: 'Reverse Image Search',
          type: 'category',
          children: [
            { id: 'tineye', name: 'TinEye', type: 'tool', url: 'https://tineye.com/' },
            { id: 'yandex-images', name: 'Yandex Images', type: 'tool', url: 'https://yandex.com/images/' },
            { id: 'google-images', name: 'Google Images', type: 'tool', url: 'https://images.google.com/' },
            { id: 'bing-visual', name: 'Bing Visual Search', type: 'tool', url: 'https://www.bing.com/visualsearch' },
            { id: 'pimeyes', name: 'PimEyes', type: 'tool', url: 'https://pimeyes.com/en' }
          ]
        },
        {
          id: 'metadata',
          name: 'Metadata / Exif',
          type: 'category',
          children: [
            { id: 'exifdata', name: 'Exif Data', type: 'tool', url: 'http://exifdata.com/' },
            { id: 'jeffreys-viewer', name: 'Jeffrey\'s Image Metadata Viewer', type: 'tool', url: 'http://exif.regex.info/exif.cgi' },
            { id: 'fotoforensics', name: 'FotoForensics', type: 'tool', url: 'http://fotoforensics.com/' }
          ]
        },
        {
          id: 'video-tools',
          name: 'Video Tools',
          type: 'category',
          children: [
            { id: 'youtube-dataviewer', name: 'YouTube DataViewer', type: 'tool', url: 'https://citizenevidence.amnestyusa.org/' },
            { id: 'ffprobe', name: 'FFprobe', type: 'tool', url: 'https://ffmpeg.org/ffprobe.html' }
          ]
        }
      ]
    },
    {
      id: 'digital-currency',
      name: 'Digital Currency',
      type: 'category',
      icon: 'Bitcoin',
      description: 'Blockchain explorers and address trackers.',
      children: [
        { id: 'blockchain', name: 'Blockchain.com', type: 'tool', url: 'https://www.blockchain.com/explorer' },
        { id: 'etherscan', name: 'Etherscan', type: 'tool', url: 'https://etherscan.io/' },
        { id: 'blockchair', name: 'Blockchair', type: 'tool', url: 'https://blockchair.com/' },
        { id: 'bitcoinwhoswho', name: 'BitcoinWhosWho', type: 'tool', url: 'https://bitcoinwhoswho.com/' },
        { id: 'walletexplorer', name: 'WalletExplorer', type: 'tool', url: 'https://www.walletexplorer.com/' }
      ]
    },
    {
      id: 'archives',
      name: 'Archives',
      type: 'category',
      icon: 'Archive',
      description: 'Historical web content and cached pages.',
      children: [
        { id: 'wayback', name: 'Wayback Machine', type: 'tool', url: 'https://archive.org/web/' },
        { id: 'archive-is', name: 'Archive.today', type: 'tool', url: 'https://archive.is/' },
        { id: 'cachedview', name: 'CachedView', type: 'tool', url: 'http://cachedview.com/' },
        { id: 'google-cache', name: 'Google Cache', type: 'tool', url: 'http://webcache.googleusercontent.com/' }
      ]
    },
    {
      id: 'malicious',
      name: 'Malicious File Analysis',
      type: 'category',
      icon: 'Lock',
      description: 'Sandbox analysis and malware signatures.',
      children: [
        { id: 'virustotal-file', name: 'VirusTotal', type: 'tool', url: 'https://www.virustotal.com/' },
        { id: 'hybrid-analysis', name: 'Hybrid Analysis', type: 'tool', url: 'https://www.hybrid-analysis.com/' },
        { id: 'joesandbox', name: 'Joe Sandbox', type: 'tool', url: 'https://www.joesandbox.com/' },
        { id: 'anyrun', name: 'Any.Run', type: 'tool', url: 'https://app.any.run/' }
      ]
    },
    {
       id: 'documentation',
       name: 'Documentation',
       type: 'category',
       icon: 'FileCode',
       children: [
         { id: 'pastebin', name: 'Pastebin', type: 'tool', url: 'https://pastebin.com/' },
         { id: 'ghostbin', name: 'Ghostbin', type: 'tool', url: 'https://ghostbin.co/' }
       ]
    }
  ]
};