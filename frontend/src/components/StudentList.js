import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Container,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  Chip
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as ViewIcon
} from '@mui/icons-material';
import { studentAPI } from '../services/api';

const StudentList = ({ onEdit }) => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState({ show: false, message: '', severity: 'success' });
  const [deleteDialog, setDeleteDialog] = useState({ open: false, student: null });
  const [viewDialog, setViewDialog] = useState({ open: false, student: null });

  const fetchStudents = async () => {
    try {
      const response = await studentAPI.getAll();
      setStudents(response.data);
    } catch (error) {
      setAlert({
        show: true,
        message: 'Error al cargar los estudiantes',
        severity: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleDelete = async (student) => {
    try {
      await studentAPI.delete(student.id);
      setStudents(students.filter(s => s.id !== student.id));
      setAlert({
        show: true,
        message: 'Estudiante eliminado exitosamente',
        severity: 'success'
      });
    } catch (error) {
      setAlert({
        show: true,
        message: 'Error al eliminar el estudiante',
        severity: 'error'
      });
    }
    setDeleteDialog({ open: false, student: null });
  };

  const getExperienceColor = (nivel) => {
    const colors = {
      principiante: 'default',
      intermedio: 'primary',
      avanzado: 'secondary',
      experto: 'success'
    };
    return colors[nivel] || 'default';
  };

  if (loading) {
    return (
      <Container maxWidth="lg">
        <Typography variant="h6" align="center" sx={{ mt: 4 }}>
          Cargando estudiantes...
        </Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Paper elevation={3} sx={{ p: 3, mt: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Estudiantes Registrados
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

        {students.length === 0 ? (
          <Typography variant="body1" align="center" sx={{ mt: 4 }}>
            No hay estudiantes registrados aún.
          </Typography>
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell><strong>Nombre</strong></TableCell>
                  <TableCell><strong>Email</strong></TableCell>
                  <TableCell><strong>Profesión</strong></TableCell>
                  <TableCell><strong>Experiencia IA</strong></TableCell>
                  <TableCell><strong>Teléfono</strong></TableCell>
                  <TableCell align="center"><strong>Acciones</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {students.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell>{`${student.nombre} ${student.apellido}`}</TableCell>
                    <TableCell>{student.email}</TableCell>
                    <TableCell>{student.profesion}</TableCell>
                    <TableCell>
                      <Chip 
                        label={student.nivel_experiencia_ia}
                        color={getExperienceColor(student.nivel_experiencia_ia)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>{student.telefono}</TableCell>
                    <TableCell align="center">
                      <IconButton
                        color="primary"
                        onClick={() => setViewDialog({ open: true, student })}
                        title="Ver detalles"
                      >
                        <ViewIcon />
                      </IconButton>
                      <IconButton
                        color="secondary"
                        onClick={() => onEdit(student)}
                        title="Editar"
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        color="error"
                        onClick={() => setDeleteDialog({ open: true, student })}
                        title="Eliminar"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}

        <Box sx={{ mt: 3, textAlign: 'center' }}>
          <Button
            variant="outlined"
            onClick={fetchStudents}
          >
            Actualizar Lista
          </Button>
        </Box>
      </Paper>

      <Dialog
        open={deleteDialog.open}
        onClose={() => setDeleteDialog({ open: false, student: null })}
      >
        <DialogTitle>Confirmar Eliminación</DialogTitle>
        <DialogContent>
          <Typography>
            ¿Estás seguro de que quieres eliminar a {deleteDialog.student?.nombre} {deleteDialog.student?.apellido}?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialog({ open: false, student: null })}>
            Cancelar
          </Button>
          <Button
            onClick={() => handleDelete(deleteDialog.student)}
            color="error"
            variant="contained"
          >
            Eliminar
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={viewDialog.open}
        onClose={() => setViewDialog({ open: false, student: null })}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Detalles del Estudiante</DialogTitle>
        <DialogContent>
          {viewDialog.student && (
            <Box sx={{ mt: 2 }}>
              <Typography><strong>Nombre:</strong> {viewDialog.student.nombre} {viewDialog.student.apellido}</Typography>
              <Typography><strong>Email:</strong> {viewDialog.student.email}</Typography>
              <Typography><strong>Profesión:</strong> {viewDialog.student.profesion}</Typography>
              <Typography><strong>Teléfono:</strong> {viewDialog.student.telefono}</Typography>
              <Typography><strong>Institución:</strong> {viewDialog.student.institucion || 'No especificada'}</Typography>
              <Typography><strong>Experiencia en IA:</strong> {viewDialog.student.nivel_experiencia_ia}</Typography>
              {viewDialog.student.motivacion && (
                <Box sx={{ mt: 2 }}>
                  <Typography><strong>Motivación:</strong></Typography>
                  <Typography variant="body2" sx={{ mt: 1, p: 1, bgcolor: 'grey.100', borderRadius: 1 }}>
                    {viewDialog.student.motivacion}
                  </Typography>
                </Box>
              )}
              <Typography sx={{ mt: 2 }}>
                <strong>Fecha de registro:</strong> {new Date(viewDialog.student.created_at).toLocaleDateString()}
              </Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setViewDialog({ open: false, student: null })}>
            Cerrar
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default StudentList;