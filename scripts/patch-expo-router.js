const fs = require('fs');
const path = require('path');

const targetFile = path.join(
  __dirname,
  '..',
  'node_modules',
  'expo-router',
  'build',
  'fork',
  'NavigationContainer.js'
);

if (!fs.existsSync(targetFile)) {
  process.exit(0);
}

const original = fs.readFileSync(targetFile, 'utf8');
const marker = 'safeSetLastUnhandledLink';

if (original.includes(marker)) {
  process.exit(0);
}

const targetSnippet = `    const [lastUnhandledLink, setLastUnhandledLink] = react_1.default.useState();
    const { getInitialState } = (0, useLinking_1.useLinking)(refContainer, {
        enabled: isLinkingEnabled,
        prefixes: [],
        ...linking,
    }, setLastUnhandledLink);`;

const replacementSnippet = `    const [lastUnhandledLink, setLastUnhandledLink] = react_1.default.useState();
    const isMountedRef = react_1.default.useRef(false);
    const pendingUnhandledLinkRef = react_1.default.useRef(undefined);
    const hasPendingUnhandledLinkRef = react_1.default.useRef(false);
    react_1.default.useEffect(() => {
        isMountedRef.current = true;
        if (hasPendingUnhandledLinkRef.current) {
            hasPendingUnhandledLinkRef.current = false;
            setLastUnhandledLink(pendingUnhandledLinkRef.current);
        }
        return () => {
            isMountedRef.current = false;
        };
    }, []);
    const safeSetLastUnhandledLink = react_1.default.useCallback((link) => {
        if (isMountedRef.current) {
            setLastUnhandledLink(link);
        }
        else {
            pendingUnhandledLinkRef.current = link;
            hasPendingUnhandledLinkRef.current = true;
        }
    }, []);
    const { getInitialState } = (0, useLinking_1.useLinking)(refContainer, {
        enabled: isLinkingEnabled,
        prefixes: [],
        ...linking,
    }, safeSetLastUnhandledLink);`;

if (!original.includes(targetSnippet)) {
  console.warn('[patch-expo-router] Expected snippet not found in NavigationContainer.js');
  process.exit(0);
}

fs.writeFileSync(targetFile, original.replace(targetSnippet, replacementSnippet), 'utf8');
console.log('[patch-expo-router] Patched NavigationContainer.js for mount-safe unhandled linking.');
