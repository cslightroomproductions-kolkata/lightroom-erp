"use client";

import { useState } from "react";

import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import PackageForm from "./PackageForm";

export default function PackageModal() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        onClick={() => setOpen(true)}
      >
        + Add Package
      </Button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="New Package"
        subtitle="Create a new photography package."
      >
        <PackageForm />
      </Modal>
    </>
  );
}