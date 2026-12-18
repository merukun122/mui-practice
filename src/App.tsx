import { useState } from 'react';
import {
  AppBar, Toolbar, Typography, Container, Paper, Stack, Grid,
  TextField, Button, IconButton, Select, MenuItem, InputLabel,
  FormControl, Chip, Rating, Card, CardContent, CardActions,
  Divider, Alert, Snackbar, Dialog, DialogTitle, DialogContent,
  DialogActions, Fab, Switch, FormControlLabel, Box, Avatar,
  Tooltip, Badge
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import SportsEsportsIcon from '@mui/icons-material/SportsEsports';

type GameItem = {
  id: number;
  title: string;
  genre: string;
  rating: number;
  cleared: boolean;
};

const initialGames: GameItem[] = [
  { id: 1, title: 'ゼルダの伝説', genre: 'アクション', rating: 5, cleared: true },
  { id: 2, title: 'ペルソナ5', genre: 'RPG', rating: 4, cleared: false },
];

export default function App() {
  const [games, setGames] = useState<GameItem[]>(initialGames);
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('RPG');
  const [rating, setRating] = useState<number>(3);
  const [onlyCleared, setOnlyCleared] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [snackMsg, setSnackMsg] = useState('');

  const handleAdd = () => {
    if (!title.trim()) return;
    setGames([{ id: Date.now(), title, genre, rating, cleared: false }, ...games]);
    setTitle('');
    setRating(3);
    setOpenDialog(false);
    setSnackMsg('ゲームを追加しました');
  };

  const handleDelete = (id: number) => {
    setGames(games.filter((g) => g.id !== id));
    setSnackMsg('削除しました');
  };

  const toggleCleared = (id: number) => {
    setGames(games.map((g) => (g.id === id ? { ...g, cleared: !g.cleared } : g)));
  };

  const filtered = onlyCleared ? games.filter((g) => g.cleared) : games;

  return (
    <Box className="min-h-screen bg-slate-100 pb-20">
      {/* 1. AppBar, 2. Toolbar, 3. Avatar, 4. Typography, 5. Badge */}
      <AppBar position="static">
        <Toolbar>
          <Avatar sx={{ bgcolor: 'secondary.main', mr: 2 }}>
            <SportsEsportsIcon />
          </Avatar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            ゲーム管理アプリ
          </Typography>
          <Badge badgeContent={games.length} color="secondary">
            <Typography variant="body2">登録数</Typography>
          </Badge>
        </Toolbar>
      </AppBar>

      {/* 6. Container, 7. Paper, 8. Stack, 9. Alert */}
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Alert severity="info" sx={{ mb: 3 }}>
          MUIコンポーネント22種類を使用した管理アプリです。右下の「＋」から登録できます。
        </Alert>

        <Paper sx={{ p: 2, mb: 3 }}>
          <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="subtitle1">登録リスト（{filtered.length}件）</Typography>
            {/* 10. FormControlLabel, 11. Switch */}
            <FormControlLabel
              control={
                <Switch
                  checked={onlyCleared}
                  onChange={(e) => setOnlyCleared(e.target.checked)}
                />
              }
              label="クリア済みのみ表示"
            />
          </Stack>
        </Paper>

        {/* 12. Divider */}
        <Divider sx={{ mb: 3 }} />

        {/* 13. Grid */}
        <Grid container spacing={2}>
          {filtered.map((game) => (
            <Grid size={{ xs: 12, sm: 6 }} key={game.id}>
              {/* 14. Card, 15. CardContent, 16. CardActions */}
              <Card>
                <CardContent>
                  <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Typography variant="h6">{game.title}</Typography>
                    {/* 17. Chip */}
                    <Chip label={game.genre} size="small" color="primary" variant="outlined" />
                  </Stack>
                  {/* 18. Rating */}
                  <Rating value={game.rating} readOnly />
                  <Box sx={{ mt: 1 }}>
                    <Chip
                      label={game.cleared ? 'クリア済み' : 'プレイ中'}
                      color={game.cleared ? 'success' : 'default'}
                      size="small"
                      onClick={() => toggleCleared(game.id)}
                    />
                  </Box>
                </CardContent>
                <CardActions sx={{ justifyContent: 'flex-end' }}>
                  {/* 19. Tooltip, 20. IconButton */}
                  <Tooltip title="削除">
                    <IconButton color="error" onClick={() => handleDelete(game.id)}>
                      <DeleteIcon />
                    </IconButton>
                  </Tooltip>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* 21. Fab */}
      <Fab
        color="primary"
        sx={{ position: 'fixed', bottom: 24, right: 24 }}
        onClick={() => setOpenDialog(true)}
      >
        <AddIcon />
      </Fab>

      {/* 22. Dialog (Title / Content / Actions) */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} fullWidth maxWidth="xs">
        <DialogTitle>新しいゲームを登録</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              label="タイトル"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              fullWidth
            />
            <FormControl fullWidth>
              <InputLabel>ジャンル</InputLabel>
              <Select
                value={genre}
                label="ジャンル"
                onChange={(e) => setGenre(e.target.value)}
              >
                <MenuItem value="RPG">RPG</MenuItem>
                <MenuItem value="アクション">アクション</MenuItem>
                <MenuItem value="FPS">FPS</MenuItem>
                <MenuItem value="パズル">パズル</MenuItem>
              </Select>
            </FormControl>
            <Box>
              <Typography variant="caption">評価</Typography>
              <Rating value={rating} onChange={(_, val) => setRating(val ?? 3)} />
            </Box>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>キャンセル</Button>
          <Button variant="contained" onClick={handleAdd}>追加</Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={Boolean(snackMsg)}
        autoHideDuration={2500}
        onClose={() => setSnackMsg('')}
        message={snackMsg}
      />
    </Box>
  );
}