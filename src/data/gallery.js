const standaloneGalleryItems = [
  {
    src: "/images/CIDCT_lab_IITKGP.jpg",
    caption: "Embedded systems laboratory at IIT Kharagpur",
    alt: "Workstations and equipment inside an embedded systems laboratory",
  },
  {
    src: "/images/l239d_motor_driver.jpg",
    caption: "L293D motor-driver module",
    alt: "L293D dual H-bridge motor-driver circuit board",
  },
  {
    src: "/images/stm32_based_proximity_detection_system.jpg",
    caption: "STM32 proximity-detection prototype",
    alt: "STM32 development board connected to an ultrasonic sensor and buzzer",
  },
];

export function getGalleryItems(projects) {
  const items = [];
  const seen = new Set();
  const addItem = (item) => {
    if (!item.src || seen.has(item.src)) return;
    seen.add(item.src);
    items.push({ ...item, key: item.src });
  };

  projects.forEach((project) => {
    addItem({
      src: project.image,
      caption: project.imageCaption || project.name,
      alt: project.name,
      projectName: project.name,
      projectSlug: project.slug,
    });

    if (project.video) {
      addItem({
        src: project.video,
        caption: project.videoCaption || `${project.name} demonstration`,
        alt: `${project.name} video demonstration`,
        projectName: project.name,
        projectSlug: project.slug,
      });
    }

    (project.gallery || []).forEach((media) => {
      addItem({
        src: media.image,
        caption: media.caption || media.alt || project.name,
        alt: media.alt || media.caption || project.name,
        projectName: project.name,
        projectSlug: project.slug,
      });
    });
  });

  standaloneGalleryItems.forEach(addItem);
  return items;
}
