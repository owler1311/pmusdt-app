import { useEffect, useMemo, useState } from "react";
import {
  Box,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  InputAdornment,
  InputBase,
  Pagination,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import usIcon from "../assets/usdt-logo.svg";
import pmIcon from "../assets/pm-logo.svg";
import searchIcon from "../assets/searchIcon.svg";
import { useAuth } from "../context/AuthContext";
import {
  getUserTransactions,
  type TransactionRecord,
} from "../services/transactionService";

const TABLE_HEADERS = [
  "From",
  "To",
  "Amount",
  "Received",
  "Date",
  "Status",
  "Link",
];

type DisplayStatus = "Successful" | "Unsuccessful" | "Checking";

const STATUS_COLORS: Record<DisplayStatus, string> = {
  Successful: "#40A578",
  Unsuccessful: "#F66066",
  Checking: "#F3AC76",
};

const STATUS_TEXT_COLORS: Record<DisplayStatus, string> = {
  Successful: "#035610",
  Unsuccessful: "#60140F",
  Checking: "#603E0F",
};

const CURRENCY_ICONS: Record<string, string> = {
  USDT: usIcon,
  PM: pmIcon,
};

const ITEMS_PER_PAGE = 7;

const getShortCurrency = (currencyName: string): "USDT" | "PM" => {
  return currencyName.toLowerCase().includes("usdt") ? "USDT" : "PM";
};

const getDisplayStatus = (
  status: TransactionRecord["status"],
): DisplayStatus => {
  return status === "success" ? "Successful" : "Unsuccessful";
};

const formatDate = (isoString: string): string => {
  const date = new Date(isoString);
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const yyyy = date.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
};

const formatDateTime = (isoString: string): string => {
  const date = new Date(isoString);
  const hh = String(date.getHours()).padStart(2, "0");
  const min = String(date.getMinutes()).padStart(2, "0");
  const ss = String(date.getSeconds()).padStart(2, "0");
  return `${formatDate(isoString)}, ${hh}:${min}:${ss}`;
};

export const DashboardPage = () => {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<TransactionRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [selectedTx, setSelectedTx] = useState<TransactionRecord | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadTransactions = async () => {
      if (!user?.id) {
        setTransactions([]);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      const data = await getUserTransactions(user.id);
      if (isMounted) {
        setTransactions(data);
        setIsLoading(false);
      }
    };

    void loadTransactions();

    return () => {
      isMounted = false;
    };
  }, [user?.id]);

  const filteredTransactions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return transactions;

    return transactions.filter((tx) => {
      const fromShort = getShortCurrency(tx.from_currency).toLowerCase();
      const toShort = getShortCurrency(tx.to_currency).toLowerCase();
      const statusText = getDisplayStatus(tx.status).toLowerCase();
      const dateText = formatDate(tx.created_at).toLowerCase();

      return (
        fromShort.includes(query) ||
        toShort.includes(query) ||
        String(tx.amount).includes(query) ||
        statusText.includes(query) ||
        dateText.includes(query) ||
        tx.network.toLowerCase().includes(query) ||
        (tx.e_voucher && tx.e_voucher.toLowerCase().includes(query)) ||
        (tx.wallet_address &&
          tx.wallet_address.toLowerCase().includes(query)) ||
        (tx.tx_id && tx.tx_id.toLowerCase().includes(query))
      );
    });
  }, [transactions, searchQuery]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredTransactions.length / ITEMS_PER_PAGE),
  );

  const paginatedTransactions = useMemo(() => {
    const startIndex = (page - 1) * ITEMS_PER_PAGE;
    return filteredTransactions.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredTransactions, page]);

  const handleCopy = (label: string, value: string) => {
    navigator.clipboard.writeText(value);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 1500);
  };

  return (
    <Box
      sx={{
        bgcolor: "#2A3342",
        borderRadius: { xs: "16px", md: "20px" },
        p: { xs: 2, sm: 3, md: 4 },
        width: "100%",
        minHeight: "500px",
      }}
    >
      <InputBase
        fullWidth
        value={searchQuery}
        onChange={(e) => {
          setSearchQuery(e.target.value);
          setPage(1);
        }}
        placeholder="Search..."
        startAdornment={
          <InputAdornment sx={{ pt: "5px" }} position="start">
            <img src={searchIcon} alt="" />
          </InputAdornment>
        }
        sx={{
          bgcolor: "#242C39",
          color: "white",
          borderRadius: "10px",
          px: 2,
          height: { xs: 48, md: 57 },
          "& input::placeholder": {
            color: "white",
            opacity: 1,
          },
        }}
      />

      <Typography
        component="h1"
        sx={{
          color: "white",
          fontWeight: 600,
          pt: { xs: 2.5, md: 4 },
          pb: { xs: 1.5, md: 1 },
          fontSize: { xs: "20px", md: "24px" },
        }}
      >
        Latest Transactions
      </Typography>

      {/* Mobile Cards View (زیر 600px) */}
      <Box
        sx={{
          display: { xs: "flex", sm: "none" },
          flexDirection: "column",
          gap: 1.5,
        }}
      >
        {isLoading ? (
          <Box
            sx={{
              bgcolor: "#242C39",
              borderRadius: "12px",
              py: 5,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <CircularProgress size={28} sx={{ color: "#1D8D94" }} />
          </Box>
        ) : paginatedTransactions.length === 0 ? (
          <Box
            sx={{
              bgcolor: "#242C39",
              borderRadius: "12px",
              py: 5,
              textAlign: "center",
              color: "#ABABAB",
              fontSize: "14px",
            }}
          >
            No transactions found.
          </Box>
        ) : (
          paginatedTransactions.map((row) => {
            const fromShort = getShortCurrency(row.from_currency);
            const toShort = getShortCurrency(row.to_currency);
            const displayStatus = getDisplayStatus(row.status);

            return (
              <Box
                key={row.id}
                sx={{
                  bgcolor: "#242C39",
                  borderRadius: "12px",
                  p: 2,
                  display: "flex",
                  flexDirection: "column",
                  gap: 1.5,
                }}
              >
                {/* ردیف بالا: ارز مبدا -> مقصد و وضعیت */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 1,
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      color: "white",
                      fontWeight: 600,
                      fontSize: "14px",
                    }}
                  >
                    <img
                      src={CURRENCY_ICONS[fromShort]}
                      alt={fromShort}
                      width={22}
                      height={22}
                    />
                    <span>{fromShort}</span>
                    <span style={{ color: "#ABABAB" }}>→</span>
                    <img
                      src={CURRENCY_ICONS[toShort]}
                      alt={toShort}
                      width={22}
                      height={22}
                    />
                    <span>{toShort}</span>
                  </Box>

                  <Box
                    component="span"
                    sx={{
                      display: "inline-flex",
                      bgcolor: STATUS_COLORS[displayStatus],
                      color: STATUS_TEXT_COLORS[displayStatus],
                      px: 1.5,
                      height: "26px",
                      fontSize: "11px",
                      fontWeight: 700,
                      borderRadius: "7px",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    {displayStatus}
                  </Box>
                </Box>

                <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.06)" }} />

                {/* ردیف وسط: مبلغ و تاریخ */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontSize: "13px",
                  }}
                >
                  <Box sx={{ color: "#ABABAB" }}>
                    Amount:{" "}
                    <Box
                      component="span"
                      sx={{ color: "white", fontWeight: 600 }}
                    >
                      {row.amount}
                    </Box>
                  </Box>
                  <Box sx={{ color: "#ABABAB" }}>
                    {formatDate(row.created_at)}
                  </Box>
                </Box>

                {/* ردیف پایین: لینک جزئیات */}
                <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                  <Typography
                    component="button"
                    type="button"
                    onClick={() => setSelectedTx(row)}
                    sx={{
                      background: "none",
                      border: "none",
                      p: 0,
                      color: "#1D8D94",
                      fontWeight: 600,
                      fontSize: "13px",
                      cursor: "pointer",
                      textDecoration: "underline",
                      "&:hover": { color: "#40A578" },
                    }}
                  >
                    See More
                  </Typography>
                </Box>
              </Box>
            );
          })
        )}
      </Box>

      {/* Tablet & Desktop Table View (600px به بالا) */}
      <TableContainer
        sx={{
          display: { xs: "none", sm: "block" },
          bgcolor: "#242C39",
          borderRadius: "10px",
        }}
      >
        <Table>
          <TableHead>
            <TableRow>
              {TABLE_HEADERS.map((header) => (
                <TableCell
                  key={header}
                  align="center"
                  sx={{
                    color: "#ABABAB",
                    borderColor: "rgba(255, 255, 255, 0.08)",
                    whiteSpace: "nowrap",
                    px: { sm: 1.5, md: 2 },
                  }}
                >
                  {header}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell
                  colSpan={TABLE_HEADERS.length}
                  align="center"
                  sx={{ py: 6, borderBottom: 0 }}
                >
                  <CircularProgress size={28} sx={{ color: "#1D8D94" }} />
                </TableCell>
              </TableRow>
            ) : paginatedTransactions.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={TABLE_HEADERS.length}
                  align="center"
                  sx={{ py: 6, color: "#ABABAB", borderBottom: 0 }}
                >
                  No transactions found.
                </TableCell>
              </TableRow>
            ) : (
              paginatedTransactions.map((row) => {
                const fromShort = getShortCurrency(row.from_currency);
                const toShort = getShortCurrency(row.to_currency);
                const displayStatus = getDisplayStatus(row.status);

                return (
                  <TableRow
                    key={row.id}
                    sx={{
                      "& td": {
                        color: "white",
                        borderColor: "rgba(255, 255, 255, 0.08)",
                        whiteSpace: "nowrap",
                        px: { sm: 1.5, md: 2 },
                      },
                      "&:last-child td": {
                        borderBottom: 0,
                      },
                    }}
                  >
                    <TableCell align="center">
                      <Box
                        sx={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 1,
                        }}
                      >
                        <img
                          src={CURRENCY_ICONS[fromShort]}
                          alt={fromShort}
                          width={24}
                          height={24}
                        />
                        {fromShort}
                      </Box>
                    </TableCell>

                    <TableCell align="center">
                      <Box
                        sx={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 1,
                        }}
                      >
                        <img
                          src={CURRENCY_ICONS[toShort]}
                          alt={toShort}
                          width={24}
                          height={24}
                        />
                        {toShort}
                      </Box>
                    </TableCell>

                    <TableCell align="center">{row.amount}</TableCell>
                    <TableCell align="center">{row.amount}</TableCell>
                    <TableCell align="center">
                      {formatDate(row.created_at)}
                    </TableCell>

                    <TableCell align="center">
                      <Box
                        component="span"
                        sx={{
                          display: "inline-flex",
                          bgcolor: STATUS_COLORS[displayStatus],
                          color: STATUS_TEXT_COLORS[displayStatus],
                          width: "93px",
                          height: "29px",
                          fontSize: "12px",
                          fontWeight: 700,
                          borderRadius: "8px",
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        {displayStatus}
                      </Box>
                    </TableCell>

                    <TableCell align="center">
                      <Typography
                        component="button"
                        type="button"
                        onClick={() => setSelectedTx(row)}
                        sx={{
                          background: "none",
                          border: "none",
                          color: "#1D8D94",
                          fontWeight: 600,
                          fontSize: "0.875rem",
                          cursor: "pointer",
                          textDecoration: "underline",
                          "&:hover": { color: "#40A578" },
                        }}
                      >
                        See More
                      </Typography>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
        <Pagination
          count={totalPages}
          page={page}
          onChange={(_, value) => setPage(value)}
          hidePrevButton
          hideNextButton
          sx={{
            "& .MuiPaginationItem-root": {
              color: "#ABABAB",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              width: { xs: "34px", sm: "40px" },
              height: { xs: "34px", sm: "40px" },
              borderRadius: "50%",
              fontSize: { xs: "14px", sm: "16px" },
              fontWeight: 600,
              mx: { xs: "3px", sm: "6px" },
            },
            "& .MuiPaginationItem-root.Mui-selected": {
              bgcolor: "#40A578",
              color: "white",
              border: "none",
              boxShadow: "0px 0px 18px rgba(64, 165, 120, 0.55)",
              "&:hover": {
                bgcolor: "#40A578",
              },
            },
          }}
        />
      </Box>

      {/* پنجره جزئیات تراکنش با کلیک روی See More */}
      <Dialog
        open={Boolean(selectedTx)}
        onClose={() => setSelectedTx(null)}
        maxWidth="sm"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              bgcolor: "#2A3342",
              color: "white",
              borderRadius: "20px",
              p: { xs: 0.5, sm: 1 },
            },
          },
        }}
      >
        <DialogTitle
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontWeight: 700,
            fontSize: { xs: "18px", sm: "20px" },
          }}
        >
          Transaction Details
          <IconButton
            onClick={() => setSelectedTx(null)}
            sx={{ color: "#ABABAB" }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.08)" }} />

        {selectedTx && (
          <DialogContent
            sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 3 }}
          >
            {[
              {
                label: "Exchange :",
                value: `${selectedTx.from_currency} → ${selectedTx.to_currency}`,
              },
              { label: "Amount :", value: `${selectedTx.amount}` },
              { label: "Network :", value: selectedTx.network },
              {
                label: "Date & Time :",
                value: formatDateTime(selectedTx.created_at),
              },
              {
                label: "Status :",
                value: getDisplayStatus(selectedTx.status),
              },
              ...(selectedTx.e_voucher
                ? [
                    {
                      label: "E-Voucher :",
                      value: selectedTx.e_voucher,
                      copyable: true,
                    },
                  ]
                : []),
              ...(selectedTx.activation_code
                ? [
                    {
                      label: "Activation Code :",
                      value: selectedTx.activation_code,
                      copyable: true,
                    },
                  ]
                : []),
              ...(selectedTx.wallet_address
                ? [
                    {
                      label: "Wallet Address :",
                      value: selectedTx.wallet_address,
                      copyable: true,
                    },
                  ]
                : []),
              ...(selectedTx.tx_id
                ? [
                    {
                      label: "Tx Id :",
                      value: selectedTx.tx_id,
                      copyable: true,
                    },
                  ]
                : []),
            ].map((item) => (
              <Box
                key={item.label}
                onClick={() =>
                  item.copyable && handleCopy(item.label, item.value)
                }
                title={item.copyable ? "Click to copy" : undefined}
                sx={{
                  bgcolor: "#1E2534",
                  borderRadius: "10px",
                  px: { xs: 2, sm: 2.5 },
                  py: 1.5,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 2,
                  cursor: item.copyable ? "pointer" : "default",
                }}
              >
                <Typography
                  variant="body2"
                  sx={{ color: "#ABABAB", flexShrink: 0 }}
                >
                  {item.label}
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    fontWeight: 600,
                    fontFamily: item.copyable ? "monospace" : "inherit",
                    wordBreak: "break-all",
                    textAlign: "right",
                  }}
                >
                  {copiedField === item.label ? "Copied!" : item.value}
                </Typography>
              </Box>
            ))}
          </DialogContent>
        )}
      </Dialog>
    </Box>
  );
};
