import instagramIcon from '../../icons/instagram.png';
import whatsappIcon from '../../icons/whatsapp.png';

interface SocialIconProps {
  platform: 'instagram' | 'whatsapp';
  className?: string;
}

export function SocialIcon({ platform, className }: SocialIconProps) {
  return (
    <img
      src={platform === 'instagram' ? instagramIcon : whatsappIcon}
      alt=""
      aria-hidden="true"
      className={className}
    />
  );
}
