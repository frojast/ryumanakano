import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Container,
  Paper,
  Grid,
  MenuItem,
  Alert,
  CircularProgress,
  styled
} from '@mui/material';
import { studentAPI } from '../services/api';

const BlinkingTextField = styled(TextField)(({ theme, hasEmailError }) => ({
  '& .MuiFormHelperText-root': {
    color: hasEmailError ? '#d32f2f !important' : theme.palette.text.secondary,
    animation: hasEmailError ? 'blink 1s infinite' : 'none',
    fontWeight: hasEmailError ? 'bold' : 'normal',
    fontSize: hasEmailError ? '0.9rem' : '0.75rem',
  },
  '& .MuiOutlinedInput-root': {
    backgroundColor: hasEmailError ? 'rgba(211, 47, 47, 0.04)' : 'transparent',
    '& fieldset': {
      borderColor: hasEmailError ? '#d32f2f !important' : theme.palette.grey[300],
      borderWidth: hasEmailError ? '2px' : '1px',
      animation: hasEmailError ? 'borderBlink 1s infinite' : 'none',
    },
    '&:hover fieldset': {
      borderColor: hasEmailError ? '#d32f2f !important' : theme.palette.primary.main,
    },
    '&.Mui-focused fieldset': {
      borderColor: hasEmailError ? '#d32f2f !important' : theme.palette.primary.main,
    },
  },
  '& .MuiInputLabel-root': {
    color: hasEmailError ? '#d32f2f !important' : theme.palette.text.secondary,
    '&.Mui-focused': {
      color: hasEmailError ? '#d32f2f !important' : theme.palette.primary.main,
    },
  },
  '@keyframes blink': {
    '0%, 50%': { 
      opacity: 1,
      transform: 'scale(1)',
    },
    '51%, 100%': { 
      opacity: 0.6,
      transform: 'scale(1.02)',
    },
  },
  '@keyframes borderBlink': {
    '0%, 50%': { 
      borderColor: '#d32f2f',
      boxShadow: '0 0 5px rgba(211, 47, 47, 0.3)',
    },
    '51%, 100%': { 
      borderColor: '#ff6b6b',
      boxShadow: '0 0 10px rgba(255, 107, 107, 0.5)',
    },
  },
}));

const StudentForm = ({ student, onSubmit, onCancel, isEditing = false }) => {
  const [formData, setFormData] = useState({
    nombre: student?.nombre || '',
    apellido: student?.apellido || '',
    profesion: student?.profesion || '',
    email: student?.email || '',
    telefono: student?.telefono || '',
    institucion: student?.institucion || '',
    nivel_experiencia_ia: student?.nivel_experiencia_ia || '',
    motivacion: student?.motivacion || ''
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({ show: false, message: '', severity: 'success' });

  const experienceLevels = [
    { value: 'principiante', label: 'Principiante' },
    { value: 'intermedio', label: 'Intermedio' },
    { value: 'avanzado', label: 'Avanzado' },
    { value: 'experto', label: 'Experto' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Validación en tiempo real para email
    if (name === 'email') {
      if (value.trim() === '') {
        setErrors(prev => ({
          ...prev,
          [name]: 'El email es requerido'
        }));
      } else if (!/\S+@\S+\.\S+/.test(value)) {
        setErrors(prev => ({
          ...prev,
          [name]: 'El email no es válido'
        }));
      } else {
        setErrors(prev => ({
          ...prev,
          [name]: ''
        }));
      }
    } else {
      // Limpiar error si existe para otros campos
      if (errors[name]) {
        setErrors(prev => ({
          ...prev,
          [name]: ''
        }));
      }
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.nombre.trim()) newErrors.nombre = 'El nombre es requerido';
    if (!formData.apellido.trim()) newErrors.apellido = 'El apellido es requerido';
    if (!formData.profesion.trim()) newErrors.profesion = 'La profesión es requerida';
    if (!formData.email.trim()) {
      newErrors.email = 'El email es requerido';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'El email no es válido';
    }
    if (!formData.telefono.trim()) newErrors.telefono = 'El teléfono es requerido';
    if (!formData.nivel_experiencia_ia) newErrors.nivel_experiencia_ia = 'El nivel de experiencia es requerido';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      setAlert({
        show: true,
        message: 'Por favor corrige los errores en el formulario',
        severity: 'error'
      });
      return;
    }

    setLoading(true);
    try {
      if (isEditing) {
        await studentAPI.update(student.id, formData);
        setAlert({
          show: true,
          message: 'Estudiante actualizado exitosamente',
          severity: 'success'
        });
      } else {
        await studentAPI.create(formData);
        setAlert({
          show: true,
          message: 'Estudiante registrado exitosamente',
          severity: 'success'
        });
        setFormData({
          nombre: '',
          apellido: '',
          profesion: '',
          email: '',
          telefono: '',
          institucion: '',
          nivel_experiencia_ia: '',
          motivacion: ''
        });
      }
      
      if (onSubmit) onSubmit();
    } catch (error) {
      setAlert({
        show: true,
        message: error.response?.data?.detail || 'Error al procesar la solicitud',
        severity: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md">
      <Paper elevation={3} sx={{ p: 4, mt: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom align="center">
          {isEditing ? 'Editar Estudiante' : 'Registro - Seminario de Inteligencia Artificial'}
        </Typography>
        
        {alert.show && (
          <Alert 
            severity={alert.severity} 
            sx={{ mb: 2 }}
            onClose={() => setAlert({ ...alert, show: false })}
          >
            {alert.message}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                name="nombre"
                label="Nombre"
                value={formData.nombre}
                onChange={handleChange}
                error={!!errors.nombre}
                helperText={errors.nombre}
              />
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                name="apellido"
                label="Apellido"
                value={formData.apellido}
                onChange={handleChange}
                error={!!errors.apellido}
                helperText={errors.apellido}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                name="profesion"
                label="Profesión"
                value={formData.profesion}
                onChange={handleChange}
                error={!!errors.profesion}
                helperText={errors.profesion}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <BlinkingTextField
                required
                fullWidth
                name="email"
                label="Correo Electrónico"
                type="email"
                value={formData.email}
                onChange={handleChange}
                error={!!errors.email}
                helperText={errors.email}
                hasEmailError={!!errors.email}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                name="telefono"
                label="Teléfono"
                value={formData.telefono}
                onChange={handleChange}
                error={!!errors.telefono}
                helperText={errors.telefono}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                name="institucion"
                label="Institución/Empresa"
                value={formData.institucion}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                select
                name="nivel_experiencia_ia"
                label="Nivel de Experiencia en IA"
                value={formData.nivel_experiencia_ia}
                onChange={handleChange}
                error={!!errors.nivel_experiencia_ia}
                helperText={errors.nivel_experiencia_ia}
              >
                {experienceLevels.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={4}
                name="motivacion"
                label="Motivación para participar en el seminario"
                value={formData.motivacion}
                onChange={handleChange}
                placeholder="Describe brevemente por qué te interesa participar en este seminario de IA..."
              />
            </Grid>

            <Grid item xs={12}>
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={loading}
                  sx={{ minWidth: 120 }}
                >
                  {loading ? <CircularProgress size={24} /> : (isEditing ? 'Actualizar' : 'Registrarse')}
                </Button>
                
                {isEditing && (
                  <Button
                    variant="outlined"
                    size="large"
                    onClick={onCancel}
                    disabled={loading}
                  >
                    Cancelar
                  </Button>
                )}
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    </Container>
  );
};

export default StudentForm;