import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  ItemReport,
  ConnectionRecord,
  UserProfile,
  Category,
  PotentialMatch,
  VerifiedReturn,
  DemoUser,
  DemoUserId,
  Language,
} from '../types';
import {
  INITIAL_ITEMS,
  INITIAL_CONNECTIONS,
  INITIAL_POTENTIAL_MATCHES,
  INITIAL_VERIFIED_RETURNS,
  DEMO_USERS,
} from '../data/mockData';
import { evaluateRuleBasedMatch } from '../utils/matching';
import { getTranslation } from '../utils/translations';

interface AppContextType {
  items: ItemReport[];
  connections: ConnectionRecord[];
  potentialMatches: PotentialMatch[];
  verifiedReturns: VerifiedReturn[];
  userProfile: UserProfile;
  currentUserId: DemoUserId;
  currentUser: DemoUser;
  switchDemoUser: (userId: DemoUserId) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, fallback?: string) => string;
  demoJourneyOpen: boolean;
  setDemoJourneyOpen: (open: boolean) => void;
  notificationBadges: {
    connections: number;
    actionRequired: boolean;
    actionLabel?: string;
    userANotifications: number;
    userBNotifications: number;
  };
  currentRoute: string;
  routeParam: string;
  noticeAccepted: boolean;
  setNoticeAccepted: (val: boolean) => void;
  navigate: (route: string) => void;

  // Report actions
  addLostReport: (data: {
    category: Category;
    title: string;
    description: string;
    generalLocation: string;
    district: string;
    date: string;
    approxTime: string;
    additionalDetails?: string;
    contactMethod: 'In-App Secure Connect' | 'Phone (Masked)' | 'Email (Masked)';
    imageUrl?: string;
  }) => { success: boolean; report?: ItemReport; error?: string };

  addFoundReport: (data: {
    category: Category;
    title: string;
    description: string;
    generalLocation: string;
    district: string;
    date: string;
    approxTime: string;
    additionalDetails?: string;
    contactMethod: 'In-App Secure Connect' | 'Phone (Masked)' | 'Email (Masked)';
    imageUrl?: string;
  }) => { success: boolean; report?: ItemReport; error?: string };

  // Match actions
  initiatePotentialMatch: (targetItemId: string, userReportId?: string) => PotentialMatch;
  dismissPotentialMatch: (matchId: string) => void;

  // Connection actions
  requestConnection: (lostItemId: string, foundItemId: string, matchId?: string) => string;
  sendMessage: (connectionId: string, text: string) => void;
  markReturnArranged: (connectionId: string, meetingNote?: string) => void;
  toggleConfirmation: (connectionId: string, role: 'finder' | 'receiver') => void;

  // Moderation & utilities
  reportConcern: (itemId: string, note: string) => void;
  resetDemoData: () => void;
  notificationMessage: string | null;
  dismissNotification: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const getRouteFromHash = () => {
    const hash = window.location.hash.replace('#', '') || '/';
    return hash;
  };

  const [rawRoute, setRawRoute] = useState<string>(getRouteFromHash());
  const [noticeAccepted, setNoticeAccepted] = useState<boolean>(() => {
    return localStorage.getItem('lostlink_notice_accepted') === 'true';
  });

  // Multilingual state: English ('en'), Sinhala ('si'), Tamil ('ta')
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('lostlink_lang');
    return saved === 'si' || saved === 'ta' || saved === 'en' ? (saved as Language) : 'en';
  });

  const setLanguage = (newLang: Language) => {
    setLanguageState(newLang);
    try {
      localStorage.setItem('lostlink_lang', newLang);
    } catch (e) {
      console.warn('Failed saving language', e);
    }
  };

  const t = (key: string, fallback?: string): string => {
    return getTranslation(key, language, fallback);
  };

  const [demoJourneyOpen, setDemoJourneyOpen] = useState(false);

  // Active Demo User: Person A (Lost Item) or Person B (Finder)
  const [currentUserId, setCurrentUserId] = useState<DemoUserId>(() => {
    const saved = localStorage.getItem('lostlink_active_demo_user');
    return saved === 'user-b' ? 'user-b' : 'user-a';
  });

  const currentUser = DEMO_USERS[currentUserId];

  const [items, setItems] = useState<ItemReport[]>(() => {
    try {
      const saved = localStorage.getItem('lostlink_items');
      return saved ? JSON.parse(saved) : INITIAL_ITEMS;
    } catch {
      return INITIAL_ITEMS;
    }
  });

  const [connections, setConnections] = useState<ConnectionRecord[]>(() => {
    try {
      const saved = localStorage.getItem('lostlink_connections');
      return saved ? JSON.parse(saved) : INITIAL_CONNECTIONS;
    } catch {
      return INITIAL_CONNECTIONS;
    }
  });

  const [potentialMatches, setPotentialMatches] = useState<PotentialMatch[]>(() => {
    try {
      const saved = localStorage.getItem('lostlink_matches');
      return saved ? JSON.parse(saved) : INITIAL_POTENTIAL_MATCHES;
    } catch {
      return INITIAL_POTENTIAL_MATCHES;
    }
  });

  const [verifiedReturns, setVerifiedReturns] = useState<VerifiedReturn[]>(() => {
    try {
      const saved = localStorage.getItem('lostlink_verified_returns');
      return saved ? JSON.parse(saved) : INITIAL_VERIFIED_RETURNS;
    } catch {
      return INITIAL_VERIFIED_RETURNS;
    }
  });

  const [notificationMessage, setNotificationMessage] = useState<string | null>(null);

  // Sync hash routing
  useEffect(() => {
    const handleHashChange = () => {
      setRawRoute(getRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // LocalStorage persistence
  useEffect(() => {
    try {
      localStorage.setItem('lostlink_items', JSON.stringify(items));
    } catch (e) {
      console.warn('Failed saving items', e);
    }
  }, [items]);

  useEffect(() => {
    try {
      localStorage.setItem('lostlink_connections', JSON.stringify(connections));
    } catch (e) {
      console.warn('Failed saving connections', e);
    }
  }, [connections]);

  useEffect(() => {
    try {
      localStorage.setItem('lostlink_matches', JSON.stringify(potentialMatches));
    } catch (e) {
      console.warn('Failed saving matches', e);
    }
  }, [potentialMatches]);

  useEffect(() => {
    try {
      localStorage.setItem('lostlink_verified_returns', JSON.stringify(verifiedReturns));
    } catch (e) {
      console.warn('Failed saving verified returns', e);
    }
  }, [verifiedReturns]);

  useEffect(() => {
    try {
      localStorage.setItem('lostlink_active_demo_user', currentUserId);
    } catch (e) {
      console.warn('Failed saving demo user', e);
    }
  }, [currentUserId]);

  useEffect(() => {
    try {
      localStorage.setItem('lostlink_notice_accepted', String(noticeAccepted));
    } catch (e) {
      console.warn('Failed saving notice', e);
    }
  }, [noticeAccepted]);

  const switchDemoUser = (userId: DemoUserId) => {
    setCurrentUserId(userId);
    const targetUser = DEMO_USERS[userId];
    showNotification(`Switched demo perspective to ${targetUser.displayName} (${targetUser.roleLabel})`);
  };

  const navigate = (route: string) => {
    const target = route.startsWith('/') ? route : `/${route}`;
    window.location.hash = target;
    setRawRoute(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showNotification = (msg: string) => {
    setNotificationMessage(msg);
  };

  const dismissNotification = () => {
    setNotificationMessage(null);
  };

  // Route breakdown
  let currentRoute = rawRoute;
  let routeParam = '';

  if (rawRoute.startsWith('/item/')) {
    currentRoute = '/item';
    routeParam = rawRoute.replace('/item/', '');
  } else if (rawRoute.startsWith('/match/')) {
    currentRoute = '/match';
    routeParam = rawRoute.replace('/match/', '');
  } else if (rawRoute.startsWith('/connect/')) {
    currentRoute = '/connect';
    routeParam = rawRoute.replace('/connect/', '');
  } else if (rawRoute.startsWith('/confirmation/')) {
    currentRoute = '/confirmation';
    routeParam = rawRoute.replace('/confirmation/', '');
  } else if (rawRoute.startsWith('/verified-return/')) {
    currentRoute = '/verified-return';
    routeParam = rawRoute.replace('/verified-return/', '');
  }

  // Derived user profile for currently active demo user
  const userReports = items.filter((i) => i.createdBy === currentUserId || (currentUserId === 'user-a' && i.isUserSubmission));
  const userSuccessfulReunions = verifiedReturns.length;
  const userVerifiedReturns = verifiedReturns.filter((vr) =>
    currentUserId === 'user-b' || vr.finderDisplayName.includes('User B')
  ).length;

  const userProfile: UserProfile = {
    id: currentUser.id,
    displayName: currentUser.displayName,
    roleLabel: currentUser.roleLabel,
    emailMasked: currentUser.emailMasked,
    phoneMasked: currentUser.phoneMasked,
    city: currentUser.city,
    memberSince: currentUser.memberSince,
    reportsCount: userReports.length,
    successfulReunions: userSuccessfulReunions,
    verifiedReturnsCount: userVerifiedReturns,
  };

  // Compute Simple Notification Indicators
  // Tracks pending messages and confirmation actions for both demo personas
  const computeNotifications = () => {
    let userACount = 0;
    let userBCount = 0;
    let actionRequired = false;
    let actionLabel: string | undefined;

    connections.forEach((conn) => {
      // Check Person A (Lost item owner) indicators
      const lastMsg = conn.messages[conn.messages.length - 1];
      if ((conn.status === 'POTENTIAL MATCH' || conn.status === 'CONNECTED') && lastMsg && lastMsg.sender === 'finder') {
        userACount += 1;
      }
      if (conn.finderConfirmed && !conn.receiverConfirmed) {
        userACount += 1;
        if (currentUserId === 'user-a') {
          actionRequired = true;
          actionLabel = 'Confirm item received';
        }
      }

      // Check Person B (Finder) indicators
      if ((conn.status === 'POTENTIAL MATCH' || conn.status === 'CONNECTED') && lastMsg && lastMsg.sender === 'lost_person') {
        userBCount += 1;
      }
      if ((conn.status === 'RETURN ARRANGED' || conn.status === 'AWAITING OTHER CONFIRMATION') && !conn.finderConfirmed) {
        userBCount += 1;
        if (currentUserId === 'user-b') {
          actionRequired = true;
          actionLabel = 'Confirm item returned';
        }
      }
    });

    const activeCount = currentUserId === 'user-a' ? userACount : userBCount;

    return {
      connections: activeCount,
      actionRequired,
      actionLabel,
      userANotifications: userACount,
      userBNotifications: userBCount,
    };
  };

  const notificationBadges = computeNotifications();

  // 1. Report Lost
  const addLostReport = (data: {
    category: Category;
    title: string;
    description: string;
    generalLocation: string;
    district: string;
    date: string;
    approxTime: string;
    additionalDetails?: string;
    contactMethod: 'In-App Secure Connect' | 'Phone (Masked)' | 'Email (Masked)';
    imageUrl?: string;
  }) => {
    if (!data.category) return { success: false, error: 'Please select a category.' };
    if (!data.title.trim()) return { success: false, error: 'Please enter an item title.' };
    if (!data.description.trim()) return { success: false, error: 'Please describe the item.' };
    if (!data.generalLocation.trim()) return { success: false, error: 'Please add the general location.' };

    const newId = `l-${Date.now().toString().slice(-4)}`;
    const newReport: ItemReport = {
      id: newId,
      type: 'lost',
      title: data.title.trim(),
      category: data.category,
      description: data.description.trim(),
      generalLocation: data.generalLocation.trim(),
      district: data.district || 'Colombo',
      date: data.date || new Date().toISOString().split('T')[0],
      approxTime: data.approxTime || 'Daytime',
      additionalDetails: data.additionalDetails?.trim(),
      contactMethod: data.contactMethod,
      imageUrl: data.imageUrl || '/src/assets/images/item_black_wallet_1790927504089.jpg',
      isUserSubmission: true,
      status: 'ACTIVE',
      createdBy: currentUserId,
      createdAt: new Date().toISOString(),
      isDemo: false,
    };

    setItems((prev) => [newReport, ...prev]);
    showNotification('Lost report submitted! It is now active and searchable in the directory.');
    return { success: true, report: newReport };
  };

  // 2. Report Found
  const addFoundReport = (data: {
    category: Category;
    title: string;
    description: string;
    generalLocation: string;
    district: string;
    date: string;
    approxTime: string;
    additionalDetails?: string;
    contactMethod: 'In-App Secure Connect' | 'Phone (Masked)' | 'Email (Masked)';
    imageUrl?: string;
  }) => {
    if (!data.category) return { success: false, error: 'Please select a category.' };
    if (!data.title.trim()) return { success: false, error: 'Please enter an item title.' };
    if (!data.description.trim()) return { success: false, error: 'Please describe the item.' };
    if (!data.generalLocation.trim()) return { success: false, error: 'Please add the general location.' };

    const newId = `f-${Date.now().toString().slice(-4)}`;
    const newReport: ItemReport = {
      id: newId,
      type: 'found',
      title: data.title.trim(),
      category: data.category,
      description: data.description.trim(),
      generalLocation: data.generalLocation.trim(),
      district: data.district || 'Colombo',
      date: data.date || new Date().toISOString().split('T')[0],
      approxTime: data.approxTime || 'Daytime',
      additionalDetails: data.additionalDetails?.trim(),
      contactMethod: data.contactMethod,
      imageUrl: data.imageUrl || '/src/assets/images/item_blue_backpack_1790927516658.jpg',
      isUserSubmission: true,
      status: 'ACTIVE',
      createdBy: currentUserId,
      createdAt: new Date().toISOString(),
      isDemo: false,
    };

    setItems((prev) => [newReport, ...prev]);
    showNotification('Found report recorded! Thank you for helping your community.');
    return { success: true, report: newReport };
  };

  // 3. Initiate Potential Match
  const initiatePotentialMatch = (targetItemId: string, userReportId?: string): PotentialMatch => {
    const targetItem = items.find((i) => i.id === targetItemId);
    if (!targetItem) {
      throw new Error('Target item not found');
    }

    // Identify user's opposite report to match against
    let sourceReport: ItemReport | undefined;
    if (userReportId) {
      sourceReport = items.find((i) => i.id === userReportId);
    }

    if (!sourceReport) {
      const oppositeType = targetItem.type === 'found' ? 'lost' : 'found';
      sourceReport =
        items.find((i) => i.type === oppositeType && i.createdBy === currentUserId) ||
        items.find((i) => i.type === oppositeType && i.category === targetItem.category) ||
        items.find((i) => i.type === oppositeType);
    }

    const lostItem = targetItem.type === 'lost' ? targetItem : sourceReport!;
    const foundItem = targetItem.type === 'found' ? targetItem : sourceReport!;

    const existing = potentialMatches.find(
      (m) =>
        (m.lostReportId === lostItem.id && m.foundReportId === foundItem.id) ||
        (m.lostReportId === foundItem.id && m.foundReportId === lostItem.id)
    );

    if (existing) {
      return existing;
    }

    const analysis = evaluateRuleBasedMatch(lostItem, foundItem);

    const matchId = `pm-${Date.now().toString().slice(-4)}`;
    const newMatch: PotentialMatch = {
      id: matchId,
      lostReportId: lostItem.id,
      foundReportId: foundItem.id,
      matchScoreReasons: analysis.reasons.length > 0 ? analysis.reasons : ['Similar reported characteristics in directory'],
      similarityLabel: analysis.similarityLabel,
      status: 'PENDING',
      createdAt: new Date().toISOString(),
    };

    setPotentialMatches((prev) => [newMatch, ...prev]);

    setItems((prev) =>
      prev.map((it) =>
        (it.id === lostItem.id || it.id === foundItem.id) && it.status === 'ACTIVE'
          ? { ...it, status: 'POTENTIAL MATCH' }
          : it
      )
    );

    return newMatch;
  };

  const dismissPotentialMatch = (matchId: string) => {
    setPotentialMatches((prev) =>
      prev.map((m) => (m.id === matchId ? { ...m, status: 'DISMISSED' } : m))
    );
    showNotification('Potential match dismissed.');
    navigate('/browse');
  };

  // 4. Request Connection
  const requestConnection = (lostItemId: string, foundItemId: string, matchId?: string): string => {
    const existing = connections.find(
      (c) =>
        (c.lostItemId === lostItemId && c.foundItemId === foundItemId) ||
        (c.lostItemId === foundItemId && c.foundItemId === lostItemId)
    );

    if (existing) {
      navigate(`/connect/${existing.id}`);
      return existing.id;
    }

    const lostItem = items.find((i) => i.id === lostItemId);
    const foundItem = items.find((i) => i.id === foundItemId);

    const otherPartyName = currentUserId === 'user-a' ? 'Demo User B (Finder)' : 'Demo User A (Lost Item)';

    const newConnId = `conn-${Date.now().toString().slice(-4)}`;
    const newConn: ConnectionRecord = {
      id: newConnId,
      potentialMatchId: matchId,
      lostItemId,
      foundItemId,
      lostItemTitle: lostItem?.title || 'Reported Lost Item',
      foundItemTitle: foundItem?.title || 'Reported Found Item',
      otherPartyName,
      status: 'CONNECTED',
      finderConfirmed: false,
      receiverConfirmed: false,
      meetingPlaceNote: `Suggested daylight public venue near ${foundItem?.generalLocation || 'a secure Sri Lankan transit/community hub'}.`,
      messages: [
        {
          id: `msg-${Date.now()}-1`,
          sender: 'system',
          senderName: 'LostLink Security',
          text: 'Potential match connection established. Remember: never share passwords, OTPs, full bank details, or NIC numbers. Meet in open, well-lit public places.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
        {
          id: `msg-${Date.now()}-2`,
          sender: currentUserId === 'user-a' ? 'lost_person' : 'finder',
          senderName: currentUser.displayName,
          text: `Hello! I noticed your report for "${foundItem?.title}" and believe it matches the item I reported. Would you be able to verify an identifying detail?`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setConnections((prev) => [newConn, ...prev]);

    if (matchId) {
      setPotentialMatches((prev) =>
        prev.map((m) => (m.id === matchId ? { ...m, status: 'CONNECTED' } : m))
      );
    }

    setItems((prev) =>
      prev.map((it) =>
        it.id === lostItemId || it.id === foundItemId
          ? { ...it, status: 'CONNECTED' }
          : it
      )
    );

    showNotification('Connection created! You have connected regarding a potential lost-and-found match.');
    navigate(`/connect/${newConnId}`);
    return newConnId;
  };

  // 5. Messaging
  const sendMessage = (connectionId: string, text: string) => {
    if (!text.trim()) return;

    // Sender role depends on active demo user
    const senderRole = currentUserId === 'user-a' ? 'lost_person' : 'finder';
    const senderName = currentUser.displayName;

    setConnections((prev) =>
      prev.map((c) => {
        if (c.id === connectionId) {
          const newMsg = {
            id: `msg-${Date.now()}`,
            sender: senderRole as 'lost_person' | 'finder',
            senderName,
            text: text.trim(),
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          };
          return {
            ...c,
            messages: [...c.messages, newMsg],
            updatedAt: new Date().toISOString(),
          };
        }
        return c;
      })
    );
  };

  // 6. Return Arrangement
  const markReturnArranged = (connectionId: string, meetingNote?: string) => {
    setConnections((prev) =>
      prev.map((c) => {
        if (c.id === connectionId) {
          return {
            ...c,
            status: 'RETURN ARRANGED',
            meetingPlaceNote: meetingNote || c.meetingPlaceNote,
            messages: [
              ...c.messages,
              {
                id: `msg-sys-${Date.now()}`,
                sender: 'system',
                senderName: 'LostLink Return Coordination',
                text: 'Return arrangement recorded. Participants can arrange an appropriate return process themselves. Meet safely in a daylight public area.',
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
              },
            ],
            updatedAt: new Date().toISOString(),
          };
        }
        return c;
      })
    );

    const conn = connections.find((c) => c.id === connectionId);
    if (conn) {
      setItems((prev) =>
        prev.map((it) =>
          it.id === conn.lostItemId || it.id === conn.foundItemId
            ? { ...it, status: 'RETURN ARRANGED' }
            : it
        )
      );
    }

    showNotification('Return arrangement confirmed! You can now proceed to mutual confirmation.');
  };

  // 7. Mutual Confirmation Flow
  const toggleConfirmation = (connectionId: string, role: 'finder' | 'receiver') => {
    setConnections((prev) =>
      prev.map((conn) => {
        if (conn.id !== connectionId) return conn;

        const nextFinderConfirmed = role === 'finder' ? !conn.finderConfirmed : conn.finderConfirmed;
        const nextReceiverConfirmed = role === 'receiver' ? !conn.receiverConfirmed : conn.receiverConfirmed;

        const bothConfirmed = nextFinderConfirmed && nextReceiverConfirmed;
        const nextStatus = bothConfirmed
          ? 'RECONNECTED'
          : nextFinderConfirmed || nextReceiverConfirmed
          ? 'AWAITING OTHER CONFIRMATION'
          : 'RETURN ARRANGED';

        const certId =
          bothConfirmed && !conn.certificateId
            ? `LL-VR-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`
            : conn.certificateId;

        const finderConfirmedAt = nextFinderConfirmed
          ? conn.finderConfirmedAt || new Date().toISOString()
          : undefined;
        const receiverConfirmedAt = nextReceiverConfirmed
          ? conn.receiverConfirmedAt || new Date().toISOString()
          : undefined;

        // When BOTH confirm:
        if (bothConfirmed && conn.status !== 'RECONNECTED') {
          setItems((itemsList) =>
            itemsList.map((it) =>
              it.id === conn.lostItemId || it.id === conn.foundItemId
                ? { ...it, status: 'RECONNECTED' }
                : it
            )
          );

          const newVr: VerifiedReturn = {
            id: `vr-${Date.now().toString().slice(-4)}`,
            connectionId: conn.id,
            certificateId: certId!,
            finderDisplayName: 'Demo User B (Finder)',
            itemTitle: conn.foundItemTitle,
            confirmedDate: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
            createdAt: new Date().toISOString(),
          };
          setVerifiedReturns((vrList) => [newVr, ...vrList]);

          showNotification('🎉 ITEM RECONNECTED! Both participants confirmed that the item was returned.');
        } else if (!bothConfirmed && (nextFinderConfirmed || nextReceiverConfirmed)) {
          setItems((itemsList) =>
            itemsList.map((it) =>
              it.id === conn.lostItemId || it.id === conn.foundItemId
                ? { ...it, status: 'AWAITING CONFIRMATION' }
                : it
            )
          );
          showNotification('Confirmation saved. Status is now AWAITING OTHER CONFIRMATION.');
        }

        return {
          ...conn,
          finderConfirmed: nextFinderConfirmed,
          receiverConfirmed: nextReceiverConfirmed,
          finderConfirmedAt,
          receiverConfirmedAt,
          status: nextStatus,
          certificateId: certId,
          updatedAt: new Date().toISOString(),
        };
      })
    );
  };

  const reportConcern = (itemId: string, note: string) => {
    showNotification(`Concern for item #${itemId} submitted for review. Thank you for keeping LostLink safe.`);
  };

  // 8. Demo Reset
  const resetDemoData = () => {
    setItems(INITIAL_ITEMS);
    setConnections(INITIAL_CONNECTIONS);
    setPotentialMatches(INITIAL_POTENTIAL_MATCHES);
    setVerifiedReturns(INITIAL_VERIFIED_RETURNS);
    setCurrentUserId('user-a');
    localStorage.removeItem('lostlink_items');
    localStorage.removeItem('lostlink_connections');
    localStorage.removeItem('lostlink_matches');
    localStorage.removeItem('lostlink_verified_returns');
    localStorage.removeItem('lostlink_active_demo_user');
    showNotification('Demo data reset to initial prototype state.');
  };

  return (
    <AppContext.Provider
      value={{
        items,
        connections,
        potentialMatches,
        verifiedReturns,
        userProfile,
        currentUserId,
        currentUser,
        switchDemoUser,
        language,
        setLanguage,
        t,
        demoJourneyOpen,
        setDemoJourneyOpen,
        notificationBadges,
        currentRoute,
        routeParam,
        noticeAccepted,
        setNoticeAccepted,
        navigate,
        addLostReport,
        addFoundReport,
        initiatePotentialMatch,
        dismissPotentialMatch,
        requestConnection,
        sendMessage,
        markReturnArranged,
        toggleConfirmation,
        reportConcern,
        resetDemoData,
        notificationMessage,
        dismissNotification,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
