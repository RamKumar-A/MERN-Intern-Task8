import { useState } from 'react';

export function useToggle() {
  const [isOpen, setIsOpen] = useState(false);
  const onOpen = () => setIsOpen(true);
  const onClose = () => setIsOpen(false);
  const toggle = () => setIsOpen(!isOpen);
  return { isOpen, onOpen, onClose, toggle };
}
