import React from 'react';
import { Grid, Card, CardContent, Typography, Box, Button } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import BusinessIcon from '@mui/icons-material/Business';
import PeopleIcon from '@mui/icons-material/People';
import { useNavigate } from 'react-router-dom';

const AssetAssign = () => {
  const navigate = useNavigate();

  const cardData = [
    {
      title: 'Employee',
      description: 'Assigning assets to employees involves tracking and recording the allocation of company-owned resources like laptops, desktops, or other equipment to specific employees.',
      icon: <PersonIcon sx={{ fontSize: 150, color: 'rgb(151, 19, 151)' }} />,
      path: '/utils/util-emp-table',
    },
    {
      title: 'Office',
      description: 'Managing assets across multiple office locations involves centralizing inventory data, tracking the distribution and usage of assets in each site, and coordinating asset transfers.',
      icon: <BusinessIcon sx={{ fontSize: 150, color: 'rgb(151, 19, 151)' }} />,
      path: '/utils/util-office-table',
    },
    {
      title: 'Client',
      description: 'Assigning assets for external and internal projects involves tracking resources allocated to both clients and employees based on project needs. For external projects, assets are managed for client use, while internal projects focus on team use.',
      icon: <PeopleIcon sx={{ fontSize: 150, color: 'rgb(151, 19, 151)' }} />,
      path: '/utils/util-client-table',
    },
  ];

  const handleCardClick = (path) => {
    navigate(path);
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: 20 }}>
      <Grid container spacing={3} justifyContent="center">
        {cardData.map((card, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Box
              sx={{
                width: '100%',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            // onClick={() => handleCardClick(card.path)}
            >
              <Card
                sx={{
                  width: '100%',
                  maxWidth: 500,
                  height: '450px',
                  textAlign: 'center',
                  boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.2)',
                  position: 'relative',
                  transition: 'transform 0.3s ease-in-out',
                  '&:hover': {
                    transform: 'scale(1.05)',
                    boxShadow: '0px 6px 30px rgba(0, 0, 0, 0.3)',
                  },
                }}
              >
                <CardContent
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'top',
                    justifyContent: 'top',
                    height: '100%',
                    position: 'relative',
                  }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {card.icon}
                  </Box>
                  <Typography variant="h1" component="div" sx={{ marginTop: 2, fontSize: 25, fontWeight: 'bold' }}>
                    {card.title}
                  </Typography>
                  <Typography variant="body1" sx={{ marginTop: 2, color: 'gray', fontSize: 20 }}>
                    {card.description}
                  </Typography>
                  <Box
                    sx={{
                      position: 'absolute',
                      bottom: 25,
                      fontSize: 30,
                      left: 0,
                      right: 0,
                      display: 'flex',
                      justifyContent: 'center',
                    }}
                  >
                    <Button
                      variant="text"
                      sx={{
                        fontSize: 25,
                        textDecoration: 'underline',
                        color: 'primary.main',
                        '&:hover': {
                          textDecoration: 'underline',
                          backgroundColor: 'transparent',
                        },
                      }}
                      onClick={() => handleCardClick(card.path)}
                    >
                      Explore Now
                    </Button>
                  </Box>

                </CardContent>
              </Card>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default AssetAssign;
