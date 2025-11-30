import { Gem, Hammer, Paintbrush, Scissors, Scan, Palette, Briefcase, Sprout, Aperture, Axe, type LucideIcon, Wrench, Plug, Droplets, Sun, Thermometer, ShieldCheck, Car, Tractor, HardHat, Waves, Signal, DoorClosed, Utensils } from 'lucide-react';
import { skills as skillsData, SkillData } from './skills-data';

export interface Skill extends SkillData {
  Icon: LucideIcon;
}

const iconMap: { [key: string]: LucideIcon } = {
  'Pottery': Scan,
  'Woodworking': Hammer,
  'Textiles': Scissors,
  'Beadwork': Gem,
  'Painting': Paintbrush,
  'Metalwork': Palette,
  'Leatherworking': Briefcase,
  'Basket Weaving': Sprout,
  'Jewelry Making': Aperture,
  'Sculpture': Axe,
  'Electrical': Plug,
  'Plumbing': Droplets,
  'Solar': Sun,
  'HVAC': Thermometer,
  'General Maintenance': Wrench,
  'Welding & Fabrication': ShieldCheck,
  'Automotive Mechanics': Car,
  'Agricultural Equipment': Tractor,
  'Construction & Masonry': HardHat,
  'Water Treatment': Waves,
  'Telecommunications': Signal,
  'Carpentry & Joinery': DoorClosed,
  'Hospitality Equipment': Utensils,
};

export const skills: Skill[] = skillsData.map(skill => ({
  ...skill,
  Icon: iconMap[skill.name]
}));
