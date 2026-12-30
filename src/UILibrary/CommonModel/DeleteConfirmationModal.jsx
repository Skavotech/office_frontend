import {
  Dialog,
  DialogContent,
  Box,
  Typography,
  Button,
  IconButton,
  CircularProgress,
} from '@mui/material'

import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded'
import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded'

const DeleteConfirmationModal = ({
  open,
  onClose,
  onConfirm,
  title = 'Delete Item',
  confirmLabel = 'Delete',
  loadingLabel = 'Deleting...',
  itemName = '',
  description = 'This action cannot be undone. Are you sure you want to continue?',
  loading = false,
}) => {
  return (
    <Dialog
      open={open}
      onClose={loading ? undefined : onClose}
      fullWidth
      maxWidth="xs"
      PaperProps={{
        sx: {
          borderRadius: 3,
          overflow: 'hidden',
          border: '1px solid #e8eeeb',
          boxShadow: '0 20px 60px rgba(35, 58, 49, 0.16)',
          backgroundColor: '#ffffff',
        },
      }}
    >
      <DialogContent sx={{ p: 0 }}>
        {/* Header */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 3,
            pt: 2.5,
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.2,
            }}
          >
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: '11px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#fff1f1',
                color: '#d64545',
              }}
            >
              <DeleteOutlineRoundedIcon fontSize="small" />
            </Box>

            <Typography
              sx={{
                fontSize: 17,
                fontWeight: 700,
                color: '#293a35',
              }}
            >
              {title}
            </Typography>
          </Box>

          <IconButton
            onClick={onClose}
            disabled={loading}
            size="small"
            sx={{
              color: '#718079',
              '&:hover': {
                backgroundColor: '#f4f7f5',
                color: '#293a35',
              },
            }}
          >
            <CloseRoundedIcon fontSize="small" />
          </IconButton>
        </Box>

        {/* Content */}
        <Box
          sx={{
            px: 3,
            pt: 2.5,
            pb: 2,
          }}
        >
          {/* Warning Box */}
          <Box
            sx={{
              display: 'flex',
              gap: 1.5,
              alignItems: 'flex-start',
              p: 1.8,
              mb: 2.2,
              borderRadius: 2,
              backgroundColor: '#fff8f8',
              border: '1px solid #f5dddd',
            }}
          >
            <WarningAmberRoundedIcon
              sx={{
                color: '#d64545',
                fontSize: 21,
                mt: 0.1,
              }}
            />

            <Typography
              sx={{
                fontSize: 12,
                lineHeight: 1.6,
                color: '#6f5555',
              }}
            >
              {description}
            </Typography>
          </Box>

          {/* Question */}
          <Typography
            sx={{
              fontSize: 14,
              color: '#56685f',
              lineHeight: 1.7,
            }}
          >
            Are you sure you want to delete
            {itemName ? (
              <>
                {' '}
                <Box
                  component="span"
                  sx={{
                    fontWeight: 700,
                    color: '#293a35',
                  }}
                >
                  {itemName}
                </Box>
              </>
            ) : (
              ' this item'
            )}
            ?
          </Typography>
        </Box>

        {/* Actions */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: 1,
            px: 3,
            py: 2,
            borderTop: '1px solid #edf1ee',
            backgroundColor: '#fafcfb',
          }}
        >
          <Button
            onClick={onClose}
            disabled={loading}
            variant="outlined"
            sx={{
              minWidth: 90,
              height: 38,
              borderRadius: 1.5,
              borderColor: '#dce4df',
              color: '#56685f',
              textTransform: 'none',
              fontSize: 12,
              fontWeight: 600,
              '&:hover': {
                borderColor: '#bfcac4',
                backgroundColor: '#f5f7f6',
              },
            }}
          >
            Cancel
          </Button>

          <Button
            onClick={onConfirm}
            disabled={loading}
            variant="contained"
            startIcon={
              loading ? (
                <CircularProgress
                  size={15}
                  sx={{ color: '#ffffff' }}
                />
              ) : (
                <DeleteOutlineRoundedIcon sx={{ fontSize: 18 }} />
              )
            }
            sx={{
              minWidth: 105,
              height: 38,
              borderRadius: 1.5,
              backgroundColor: '#d64545',
              color: '#ffffff',
              textTransform: 'none',
              fontSize: 12,
              fontWeight: 600,
              boxShadow: 'none',
              '&:hover': {
                backgroundColor: '#bd3737',
                boxShadow: 'none',
              },
              '&:disabled': {
                backgroundColor: '#e6a5a5',
                color: '#ffffff',
              },
            }}
          >
            {loading ? loadingLabel : confirmLabel}
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  )
}

export default DeleteConfirmationModal
