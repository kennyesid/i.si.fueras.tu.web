"use client";

import { useEffect, useState } from "react";
import {
  getVoucherPrograms,
  LATAM_PILLAR_SHOWCASE_DATA,
} from "@/services/vouchers.service";
import type { VoucherProgram } from "@/types";

export function useVoucherPrograms() {
  const [programs, setPrograms] = useState<VoucherProgram[]>(LATAM_PILLAR_SHOWCASE_DATA);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    getVoucherPrograms()
      .then((data) => {
        if (mounted && data.length > 0) {
          setPrograms(data);
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  return { programs, loading };
}
