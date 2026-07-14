"use client";

import { useEffect, useState } from "react";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";

interface Category {
  id: number;
  name: string;
}

export default function PackageForm() {
  const [categories, setCategories] = useState<Category[]>([]);

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    serviceCategoryId: "",

    price: "",

    coverage: "",

    photographers: 1,
    videographers: 0,
    editors: 0,

    drone: false,
    preWedding: false,

    albumSize: "",
    albumSheets: "",

    editedPhotos: "",

    cinematicFilm: "",

    teaser: false,

    reels: 0,

    coffeeBook: false,

    frames: 0,

    usb: false,

    giftBox: false,

    cloudBackup: false,

    deliveryDays: "",

    description: "",
  });

  useEffect(() => {
    loadCategories();
  }, []);

  async function loadCategories() {
    const res = await fetch("/api/service-categories");

    const data = await res.json();

    setCategories(data);
  }

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLSelectElement |
      HTMLTextAreaElement
    >
  ) {
    const { name, value, type } = e.target;

    setForm({
      ...form,
      [name]:
        type === "checkbox"
          ? (e.target as HTMLInputElement).checked
          : value,
    });
  }

  async function savePackage(
    e: React.FormEvent
  ) {
    e.preventDefault();

    setLoading(true);

    const res = await fetch("/api/packages", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(form),
    });

    setLoading(false);

    if (!res.ok) {
      alert("Failed");

      return;
    }

    alert("Package Added");

    window.location.reload();
  }

  return (
    <form
      onSubmit={savePackage}
      className="grid grid-cols-2 gap-4"
    >
      <Input
        name="name"
        placeholder="Package Name"
        value={form.name}
        onChange={handleChange}
      />

      <Select
        name="serviceCategoryId"
        value={form.serviceCategoryId}
        onChange={handleChange}
      >
        <option value="">
          Select Category
        </option>

        {categories.map((cat) => (
          <option
            key={cat.id}
            value={cat.id}
          >
            {cat.name}
          </option>
        ))}
      </Select>

      <Input
        name="price"
        placeholder="Price"
        value={form.price}
        onChange={handleChange}
      />

      <Input
        name="coverage"
        placeholder="Coverage"
        value={form.coverage}
        onChange={handleChange}
      />

      <Input
        name="photographers"
        placeholder="Photographers"
        value={form.photographers}
        onChange={handleChange}
      />

      <Input
        name="videographers"
        placeholder="Videographers"
        value={form.videographers}
        onChange={handleChange}
      />

      <Input
        name="editors"
        placeholder="Editors"
        value={form.editors}
        onChange={handleChange}
      />

      <Input
        name="albumSize"
        placeholder="Album Size"
        value={form.albumSize}
        onChange={handleChange}
      />

      <Input
        name="albumSheets"
        placeholder="Album Sheets"
        value={form.albumSheets}
        onChange={handleChange}
      />

      <Input
        name="editedPhotos"
        placeholder="Edited Photos"
        value={form.editedPhotos}
        onChange={handleChange}
      />

      <Input
        name="cinematicFilm"
        placeholder="Film Duration"
        value={form.cinematicFilm}
        onChange={handleChange}
      />

      <Input
        name="reels"
        placeholder="Instagram Reels"
        value={form.reels}
        onChange={handleChange}
      />

      <Input
        name="deliveryDays"
        placeholder="Delivery Days"
        value={form.deliveryDays}
        onChange={handleChange}
      />

      <div className="col-span-2 grid grid-cols-3 gap-4">

        <label>
          <input
            type="checkbox"
            name="drone"
            checked={form.drone}
            onChange={handleChange}
          />

          Drone
        </label>

        <label>
          <input
            type="checkbox"
            name="preWedding"
            checked={form.preWedding}
            onChange={handleChange}
          />

          Pre Wedding
        </label>

        <label>
          <input
            type="checkbox"
            name="teaser"
            checked={form.teaser}
            onChange={handleChange}
          />

          Teaser
        </label>

        <label>
          <input
            type="checkbox"
            name="coffeeBook"
            checked={form.coffeeBook}
            onChange={handleChange}
          />

          Coffee Book
        </label>

        <label>
          <input
            type="checkbox"
            name="usb"
            checked={form.usb}
            onChange={handleChange}
          />

          USB
        </label>

        <label>
          <input
            type="checkbox"
            name="giftBox"
            checked={form.giftBox}
            onChange={handleChange}
          />

          Gift Box
        </label>

        <label>
          <input
            type="checkbox"
            name="cloudBackup"
            checked={form.cloudBackup}
            onChange={handleChange}
          />

          Cloud Backup
        </label>

      </div>

      <div className="col-span-2">

        <Textarea
          name="description"
          placeholder="Package Description"
          value={form.description}
          onChange={handleChange}
          rows={5}
        />

      </div>

      <div className="col-span-2">

        <Button
          type="submit"
          className="w-full"
          disabled={loading}
        >
          {loading
            ? "Saving..."
            : "Save Package"}
        </Button>

      </div>

    </form>
  );
}