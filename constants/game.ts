import { Dimensions } from 'react-native';

export const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export const BLOCK_COLORS = [
    // 1-10
    '#FF3B30', '#FF9500', '#FFCC00', '#4CD964', '#5AC8FA',
    '#5856D6', '#FF2D55', '#8E8E93', '#000000', '#FFFFFF',
    // 11-20 (Teens - variations)
    '#FF6B6B', '#FFA836', '#FFE066', '#8CE99A', '#74C0FC',
    '#9775FA', '#F06595', '#CED4DA', '#343A40', '#F8F9FA',
];

export const NUMBER_NAMES = [
    'One', 'Two', 'Three', 'Four', 'Five',
    'Six', 'Seven', 'Eight', 'Nine', 'Ten',
    'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen',
    'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen', 'Twenty'
];

export const BLOCK_FACES = [
    // 1-10
    '😀', '🤓', '😉', '😎', '🤩', '🥳', '🤠', '🤖', '👽', '🌟',
    // 11-20
    '😜', '🤪', '🤭', '😇', '🥰', '🦸', '🐱', '🐶', '🦊', '👑'
];

export const MAX_BLOCKS = 100;
export const BLOCKS_PER_COLUMN = 10;
export const BLOCK_SIZE = Math.max(30, Math.floor((SCREEN_HEIGHT * 0.5) / BLOCKS_PER_COLUMN));
export const BLOCK_GAP = 4;
