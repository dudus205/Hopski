// Most między grą a iPhone'em. W zwykłej przeglądarce nic nie robi.
import { Capacitor } from '@capacitor/core';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { Share } from '@capacitor/share';

if (Capacitor.isNativePlatform()) {
  const quiet = p => p.catch(() => {});
  window.Native = {
    tap: kind => quiet(
      kind === 'fall' ? Haptics.notification({ type: NotificationType.Error })
      : kind === 'win' ? Haptics.notification({ type: NotificationType.Success })
      : Haptics.impact({ style: { light: ImpactStyle.Light, medium: ImpactStyle.Medium, heavy: ImpactStyle.Heavy }[kind] })),
    share: text => quiet(Share.share({ text }))
  };
}
