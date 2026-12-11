import { useTranslation } from 'react-i18next';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import IconButton from '@mui/material/IconButton';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import FilterListIcon from '@mui/icons-material/FilterList';

const searchFieldSx = {
    '& .MuiOutlinedInput-root': {
        borderRadius: '10px',
        backgroundColor: 'var(--brand-light-background)',
        color: 'rgba(0, 0, 0, 0.87)',
        '& input': { color: 'rgba(0, 0, 0, 0.87)' },
        '& input::placeholder': { color: 'rgba(0, 0, 0, 0.55)', opacity: 1 },
        '& fieldset': { borderColor: 'rgba(var(--brand-primary-rgb),0.3)' },
        '&:hover fieldset': { borderColor: 'var(--brand-primary)' },
        '&.Mui-focused fieldset': { borderColor: 'var(--brand-primary)', borderWidth: '2px' },
    },
};

const selectSx = {
    borderRadius: '10px',
    backgroundColor: 'var(--brand-light-background)',
    color: 'rgba(0, 0, 0, 0.87)',
    '& .MuiSelect-select': { color: 'rgba(0, 0, 0, 0.87)' },
    '& .MuiSelect-icon': { color: 'rgba(0, 0, 0, 0.54)' },
    '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(var(--brand-primary-rgb),0.3)' },
    '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--brand-primary)' },
    '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: 'var(--brand-primary)', borderWidth: '2px' },
};

const menuProps = {
    PaperProps: {
        sx: {
            backgroundColor: 'var(--brand-light-background)',
            color: 'rgba(0, 0, 0, 0.87)',
            "& .MuiMenuItem-root": {
                color: 'rgba(0, 0, 0, 0.87)',
                "&:hover": { backgroundColor: "rgba(var(--brand-primary-rgb),0.15)" },
                "&.Mui-selected": {
                    backgroundColor: "rgba(var(--brand-primary-rgb),0.25)",
                    color: "var(--brand-primary)",
                },
            },
        },
    },
};

const PerfumeFilters = ({
    searchTerm,
    onSearchChange,
    onSearchSubmit,
    onClearSearch,
    perfumeType,
    onTypeChange,
    perfumeSeason,
    onSeasonChange,
    active,
    onActiveChange,
    disabled = false
}) => {
    const { t } = useTranslation();

    return (
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>

            {/* Search Bar */}
            <Box
                component="form"
                onSubmit={onSearchSubmit}
                sx={{ flex: { xs: '1 1 100%', sm: '1 1 300px' }, minWidth: { xs: 0, sm: 250 } }}
            >
                <TextField
                    fullWidth
                    size="small"
                    placeholder={t('admin.perfume.filter.searchPlaceholder')}
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                    sx={searchFieldSx}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchIcon sx={{ color: 'var(--brand-primary)' }} />
                            </InputAdornment>
                        ),
                        endAdornment: searchTerm && (
                            <InputAdornment position="end">
                                <IconButton size="small" onClick={onClearSearch}>
                                    <CloseIcon fontSize="small" />
                                </IconButton>
                            </InputAdornment>
                        ),
                    }}
                />
            </Box>

            {/* Select Filters */}
            <Box
                sx={{
                    display: { xs: 'grid', sm: 'contents' },
                    gridTemplateColumns: { xs: '1fr 1fr', sm: 'none' },
                    gap: { xs: 1.5, sm: 0 },
                    flex: { xs: '1 1 100%', sm: '0 0 auto' },
                }}
            >
            {/* Status Filter */}
            {onActiveChange && (
                <FormControl size="small" sx={{ minWidth: { xs: 0, sm: 150 } }}>
                    <Select
                        value={active}
                        onChange={(e) => onActiveChange(e.target.value)}
                        displayEmpty
                        sx={selectSx}
                        MenuProps={menuProps}
                    >
                        <MenuItem value="">
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <FilterListIcon fontSize="small" />
                                <span>{t('admin.perfume.filter.allStatus')}</span>
                            </Box>
                        </MenuItem>
                        <MenuItem value="true">{t('admin.perfume.filter.active')}</MenuItem>
                        <MenuItem value="false">{t('admin.perfume.filter.inactive')}</MenuItem>
                    </Select>
                </FormControl>
            )}

            {/* Type Filter */}
            <FormControl size="small" sx={{ minWidth: { xs: 0, sm: 180 } }}>
                <Select
                    value={perfumeType}
                    onChange={(e) => onTypeChange(e.target.value)}
                    displayEmpty
                    sx={selectSx}
                    MenuProps={menuProps}
                    disabled={disabled}
                >
                    <MenuItem value="">
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <FilterListIcon fontSize="small" />
                            <span>{t('admin.perfume.filter.allTypes')}</span>
                        </Box>
                    </MenuItem>
                    <MenuItem value="FEMALE">{t('admin.perfume.filter.female')}</MenuItem>
                    <MenuItem value="MALE">{t('admin.perfume.filter.male')}</MenuItem>
                    <MenuItem value="UNISEX">{t('admin.perfume.filter.unisex')}</MenuItem>
                </Select>
            </FormControl>

            {/* Season Filter */}
            <FormControl size="small" sx={{ minWidth: { xs: 0, sm: 150 } }}>
                <Select
                    value={perfumeSeason}
                    onChange={(e) => onSeasonChange(e.target.value)}
                    displayEmpty
                    sx={selectSx}
                    MenuProps={menuProps}
                    disabled={disabled}
                >
                    <MenuItem value="">
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <FilterListIcon fontSize="small" />
                            <span>{t('admin.perfume.filter.allSeasons')}</span>
                        </Box>
                    </MenuItem>
                    <MenuItem value="SPRING">{t('admin.perfume.filter.spring')}</MenuItem>
                    <MenuItem value="SUMMER">{t('admin.perfume.filter.summer')}</MenuItem>
                    <MenuItem value="FALL">{t('admin.perfume.filter.fall')}</MenuItem>
                    <MenuItem value="WINTER">{t('admin.perfume.filter.winter')}</MenuItem>
                </Select>
            </FormControl>
            </Box>

        </Box>
    );
};

export default PerfumeFilters;