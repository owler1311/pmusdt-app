import { useState } from "react";
import {
  Box,
  Button,
  Divider,
  InputBase,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import copyIcon from "../assets/copyIcon.svg";
import dimondIcom from "../assets/dimondIcon.svg";
import friendsIcon from "../assets/friendsIcon.svg";
import greenDiamondIcon from "../assets/greenDiamondIcon.svg";
import usdt from "../assets/usdt-logo.svg";
import { WithdrawModal } from "../components/organisms/WithdrawModal";

const AFFILIATE_LINK =
  "Https://En.Flashobmen.Com/Ref/Acc0c4c8-C799-4216-A281-6d3d3c43a480";

export const PartnerPage = () => {
  const impressionsData = [
    {
      id: 1,
      amount: 100,
      to: "X09aa998ee454c456255daf3ac94908f1dcfb7033",
      date: "25-02-2023",
      status: "Done",
    },
    {
      id: 2,
      amount: 100,
      to: "X09aa998ee454c456255daf3ac94908f1dcfb7033",
      date: "25-02-2023",
      status: "Waiting",
    },
    {
      id: 3,
      amount: 100,
      to: "X09aa998ee454c456255daf3ac94908f1dcfb7033",
      date: "25-02-2023",
      status: "Done",
    },
    {
      id: 4,
      amount: 100,
      to: "X09aa998ee454c456255daf3ac94908f1dcfb7033",
      date: "25-02-2023",
      status: "Done",
    },
  ];

  const [openWithdraw, setOpenWithdraw] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(AFFILIATE_LINK);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Box
      sx={{
        bgcolor: "#2A3342",
        borderRadius: { xs: "16px", md: "20px" },
        width: "100%",
        py: { xs: 2.5, sm: 4 },
        px: { xs: 2, sm: 3 },
      }}
    >
      <Typography
        sx={{
          color: "#ABABAB",
          fontSize: { xs: "16px", sm: "20px" },
          fontWeight: 700,
          pb: 1.5,
        }}
      >
        Your Affiliate Link :
      </Typography>

      {/* Affiliate Link Box */}
      <Box
        sx={{
          borderRadius: "10px",
          bgcolor: "#242C39",
          height: { xs: "50px", sm: "59px" },
          width: "100%",
          pl: { xs: 2, sm: "25px" },
          alignItems: "center",
          display: "flex",
          justifyContent: "space-between",
          gap: 1.5,
          overflow: "hidden",
        }}
      >
        <InputBase
          fullWidth
          readOnly
          value={AFFILIATE_LINK}
          sx={{
            color: "white",
            fontSize: { xs: "13px", sm: "15px" },
            "& input": {
              textOverflow: "ellipsis",
            },
          }}
        />

        <Button
          onClick={handleCopyLink}
          startIcon={
            !copied ? (
              <Box
                component="img"
                src={copyIcon}
                alt=""
                sx={{ width: "18px", height: "18px" }}
              />
            ) : undefined
          }
          sx={{
            bgcolor: "#353F50",
            width: { xs: "86px", sm: "106px" },
            height: { xs: "50px", sm: "59px" },
            flexShrink: 0,
            borderRadius: "10px",
            color: copied ? "#40A578" : "#ABABAB",
            textTransform: "none",
            fontSize: { xs: "14px", sm: "16px" },
            fontWeight: 700,
            "&:hover": {
              bgcolor: "#3e4a5e",
            },
          }}
        >
          {copied ? "Copied!" : "Copy"}
        </Button>
      </Box>

      {/* Wallet Balance & Friends Cards */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", lg: "row" },
          gap: { xs: 2, sm: "20px" },
          mt: "15px",
        }}
      >
        {/* Card 1: Your Wallet Balance */}
        <Box
          sx={{
            display: "flex",
            bgcolor: "#242C39",
            width: { xs: "100%", lg: "517px" },
            flexShrink: { lg: 0 },
            height: { xs: "auto", sm: "112px" },
            py: { xs: 2, sm: 0 },
            alignItems: "center",
            borderRadius: "10px",
          }}
        >
          <Box
            sx={{
              px: "15px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 1.5,
              width: "100%",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", minWidth: 0 }}>
              <Box
                sx={{
                  borderRadius: "50%",
                  bgcolor: "#40A578",
                  width: { xs: "50px", sm: "67px" },
                  height: { xs: "50px", sm: "67px" },
                  flexShrink: 0,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  boxShadow: "0px 0px 25px rgba(58, 167, 118, 0.45)",
                }}
              >
                <Box
                  component="img"
                  src={dimondIcom}
                  sx={{ width: { xs: 24, sm: "auto" } }}
                />
              </Box>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  flexDirection: "column",
                  ml: { xs: "12px", sm: "15px" },
                  minWidth: 0,
                }}
              >
                <Typography
                  sx={{
                    fontSize: { xs: "13px", sm: "16px" },
                    color: "white",
                  }}
                >
                  Your Wallet Balance
                </Typography>
                <Typography
                  sx={{
                    fontSize: { xs: "16px", sm: "18px" },
                    fontWeight: 700,
                    color: "#40A578",
                  }}
                >
                  320 USDT
                </Typography>
              </Box>
            </Box>

            <Button
              onClick={() => setOpenWithdraw(true)}
              sx={{
                bgcolor: "#40A578",
                color: "white",
                textTransform: "none",
                borderRadius: "10px",
                width: { xs: "102px", sm: "133px" },
                height: { xs: "42px", sm: "51px" },
                fontSize: { xs: "13px", sm: "14px" },
                fontWeight: 600,
                mr: { xs: 0, sm: "15px" },
                flexShrink: 0,
                "&:hover": {
                  bgcolor: "#369168",
                },
              }}
            >
              Withdraw
            </Button>
          </Box>
        </Box>

        {/* Card 2: Your Friends */}
        <Box
          sx={{
            display: "flex",
            bgcolor: "#242C39",
            flex: 1,
            width: "100%",
            height: { xs: "auto", sm: "112px" },
            py: { xs: 2, sm: 0 },
            alignItems: "center",
            borderRadius: "10px",
            px: "15px",
          }}
        >
          <Box
            sx={{
              borderRadius: "50%",
              bgcolor: "#F04E85",
              width: { xs: "50px", sm: "67px" },
              height: { xs: "50px", sm: "67px" },
              flexShrink: 0,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              boxShadow: "0px 0px 25px rgba(240, 78, 133, 0.45)",
            }}
          >
            <Box
              component="img"
              src={friendsIcon}
              alt=""
              sx={{ width: { xs: 24, sm: "auto" } }}
            />
          </Box>
          <Box
            sx={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              flexDirection: "column",
              ml: { xs: "12px", sm: "15px" },
            }}
          >
            <Typography
              sx={{ fontSize: { xs: "13px", sm: "16px" }, color: "white" }}
            >
              Your Friends
            </Typography>
            <Typography
              sx={{
                fontSize: { xs: "16px", sm: "18px" },
                fontWeight: 700,
                color: "#F04E85",
              }}
            >
              32
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Info Line */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          mt: "15px",
          mb: "25px",
        }}
      >
        <Typography
          component="span"
          sx={{ color: "#ABABAB", fontSize: "14px", fontWeight: 700 }}
        >
          Get
        </Typography>

        <Typography
          component="span"
          sx={{
            color: "#ABABAB",
            fontSize: "14px",
            fontWeight: 700,
            ml: "4px",
          }}
        >
          10
        </Typography>
        <Box
          component="img"
          src={greenDiamondIcon}
          alt=""
          sx={{ width: "16px", height: "16px", mx: "4px" }}
        />
        <Typography
          component="span"
          sx={{ color: "#ABABAB", fontSize: "14px", fontWeight: 700 }}
        >
          For Each Invited User
        </Typography>
      </Box>

      {/* Your Impressions */}
      <Box>
        <Typography
          sx={{
            color: "white",
            fontSize: { xs: "18px", sm: "20px" },
            fontWeight: 700,
            mb: "15px",
          }}
        >
          Your Impressions
        </Typography>

        {/* Mobile Cards View (زیر 600px) */}
        <Box
          sx={{
            display: { xs: "flex", sm: "none" },
            flexDirection: "column",
            gap: 1.5,
          }}
        >
          {impressionsData.map((row) => (
            <Box
              key={row.id}
              sx={{
                bgcolor: "#242C39",
                borderRadius: "10px",
                p: 2,
                display: "flex",
                flexDirection: "column",
                gap: 1.25,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Box
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 1,
                    color: "white",
                  }}
                >
                  <Box
                    component="img"
                    src={usdt}
                    alt="USDT"
                    sx={{ width: "22px", height: "22px" }}
                  />
                  <Typography sx={{ fontSize: "14px", fontWeight: 600 }}>
                    {row.amount} USDT
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    px: 1.5,
                    height: "26px",
                    borderRadius: "6px",
                    fontSize: "12px",
                    fontWeight: 700,
                    bgcolor: row.status === "Done" ? "#40A578" : "#F5A665",
                    color: row.status === "Done" ? "#035610" : "#603E0F",
                  }}
                >
                  {row.status}
                </Box>
              </Box>

              <Divider sx={{ borderColor: "#323D4F" }} />

              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 1.5,
                  fontSize: "12px",
                }}
              >
                <Typography
                  sx={{
                    color: "#ABABAB",
                    fontSize: "12px",
                    fontFamily: "monospace",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  To: <span style={{ color: "white" }}>{row.to}</span>
                </Typography>
                <Typography
                  sx={{
                    color: "#ABABAB",
                    fontSize: "12px",
                    whiteSpace: "nowrap",
                    flexShrink: 0,
                  }}
                >
                  {row.date}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>

        {/* Tablet & Desktop Table View (600px به بالا) */}
        <TableContainer
          sx={{
            display: { xs: "none", sm: "block" },
            bgcolor: "#242C39",
            borderRadius: "10px",
            px: "15px",
          }}
        >
          <Table>
            <TableHead>
              <TableRow>
                <TableCell
                  align="center"
                  sx={{
                    color: "#ABABAB",
                    borderBottom: "1px solid #323D4F",
                    fontWeight: 600,
                    whiteSpace: "nowrap",
                  }}
                >
                  Amount
                </TableCell>
                <TableCell
                  align="center"
                  sx={{
                    color: "#ABABAB",
                    borderBottom: "1px solid #323D4F",
                    fontWeight: 600,
                    whiteSpace: "nowrap",
                  }}
                >
                  To
                </TableCell>
                <TableCell
                  align="center"
                  sx={{
                    color: "#ABABAB",
                    borderBottom: "1px solid #323D4F",
                    fontWeight: 600,
                    whiteSpace: "nowrap",
                  }}
                >
                  Date
                </TableCell>
                <TableCell
                  align="center"
                  sx={{
                    color: "#ABABAB",
                    borderBottom: "1px solid #323D4F",
                    fontWeight: 600,
                    whiteSpace: "nowrap",
                  }}
                >
                  Status
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {impressionsData.map((row) => (
                <TableRow
                  key={row.id}
                  sx={{
                    "&:last-child td": { borderBottom: 0 },
                  }}
                >
                  <TableCell
                    sx={{
                      borderBottom: "1px solid #323D4F",
                      color: "white",
                      whiteSpace: "nowrap",
                    }}
                    align="center"
                  >
                    <Box
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      <Box
                        component="img"
                        src={usdt}
                        alt="USDT"
                        sx={{ width: "22px", height: "22px" }}
                      />
                      <Typography
                        component="span"
                        sx={{ fontSize: "14px", fontWeight: 600 }}
                      >
                        {row.amount}
                      </Typography>
                    </Box>
                  </TableCell>

                  <TableCell
                    sx={{
                      borderBottom: "1px solid #323D4F",
                      color: "white",
                      fontSize: "14px",
                      maxWidth: { sm: 180, lg: "none" },
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                    align="center"
                  >
                    {row.to}
                  </TableCell>

                  <TableCell
                    sx={{
                      borderBottom: "1px solid #323D4F",
                      color: "white",
                      fontSize: "14px",
                      whiteSpace: "nowrap",
                    }}
                    align="center"
                  >
                    {row.date}
                  </TableCell>

                  <TableCell
                    sx={{
                      borderBottom: "1px solid #323D4F",
                      whiteSpace: "nowrap",
                    }}
                    align="center"
                  >
                    <Box
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "88px",
                        height: "28px",
                        borderRadius: "6px",
                        fontSize: "13px",
                        fontWeight: 700,
                        bgcolor: row.status === "Done" ? "#40A578" : "#F5A665",
                        color: row.status === "Done" ? "#035610" : "#603E0F",
                      }}
                    >
                      {row.status}
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

      <WithdrawModal
        open={openWithdraw}
        onClose={() => setOpenWithdraw(false)}
      />
    </Box>
  );
};
