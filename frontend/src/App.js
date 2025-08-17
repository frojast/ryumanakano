import React, { useState } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import {
  CssBaseline,
  AppBar,
  Toolbar,
  Typography,
  Container,
  Tabs,
  Tab,
  Box
} from '@mui/material';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

function TabPanel({ children, value, index, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box>{children}</Box>}
    </div>
  );
}

function App() {
  const [tabValue, setTabValue] = useState(0);
  const [editingStudent, setEditingStudent] = useState(null);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
    if (newValue !== 0) {
      setEditingStudent(null);
    }
  };

  const handleEditStudent = (student) => {
    setEditingStudent(student);
    setTabValue(0);
  };

  const handleFormSubmit = () => {
    setEditingStudent(null);
    if (tabValue === 0) {
      setTimeout(() => setTabValue(1), 1000);
    }
  };

  const handleCancelEdit = () => {
    setEditingStudent(null);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Seminario de Inteligencia Artificial - Sistema de Registro
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg">
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mt: 3 }}>
          <Tabs value={tabValue} onChange={handleTabChange} aria-label="navigation tabs">
            <Tab label={editingStudent ? "Editar Estudiante" : "Registro"} />
            <Tab label="Lista de Estudiantes" />
          </Tabs>
        </Box>

        <TabPanel value={tabValue} index={0}>
          <StudentForm
            student={editingStudent}
            onSubmit={handleFormSubmit}
            onCancel={handleCancelEdit}
            isEditing={!!editingStudent}
          />
        </TabPanel>

        <TabPanel value={tabValue} index={1}>
          <StudentList onEdit={handleEditStudent} />
        </TabPanel>
      </Container>
    </ThemeProvider>
  );
}

export default App;