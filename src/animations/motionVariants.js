// HOME PAGE 
export const lineSlide = {
  hidden: {
    opacity: 0, 
    x: 40
  }, 
  visible: {
    opacity: 1, 
    x: 0, 
    transition: {
      duration: 0.4, 
      ease: "easeInOut", 
    }
  }
}

export const titleSlide = {
  hidden: {
    opacity: 0, 
    x: -40
  }, 
  visible: {
    opacity: 1, 
    x: 0,
    transition: {
      duration: 0.4, 
      ease: "easeInOut"
    }
  }
}

export const staggerContainer = {
  hidden: {
    opacity: 0
  }, 

  visible: {
    opacity: 1, 
    transition: {
      delayChildren: 0.07, 
      staggerChildren: 0.2
    }
  }, 
  exit: {
    opacity: 0, 
    y: -20, 
    transition: {
      duration: 0.5, 
      ease: "easeInOut"
    }
  }
}

export const staggerChildren = {
  hidden: { 
    opacity: 0, 
    y: 10, 
    scale: 0.97
  }, 

  visible: {
    opacity: 1, 
    y: 0, 
    scale: 1, 
    transition: {
      duration: 0.4, 
      ease: "easeInOut"
    }
  }
}

export const staggerChildrenDown = {
  hidden: { 
    opacity: 0, 
    y: -10, 
    scale: 0.97
  }, 

  visible: {
    opacity: 1, 
    y: 0, 
    scale: 1, 
    transition: {
      duration: 0.4, 
      ease: "easeInOut"
    }
  }
}

// BACKDROP 
export const backdropFade = {
  hidden: {opacity: 0}, 
  visible: {opacity: 1, transition: {duration: 0.3}},
  exit: { opacity: 0, transition: {duration: 0.3}}
}

export const sidebarSlide = {
  hidden: {x: 400},
  visible: {x: 0, transition: { duration: 0.4, delayChildren: 0.08, staggerChildren: 0.09, }}, 
  exit: {x: 400, transition: { duration: 0.4 }}
}

export const menuSidebarSlide = {
  hidden: {x: 400},
  visible: {x: 0, transition: { duration: 0.4, delayChildren: 0.1, staggerChildren: 0.09, }}, 
  exit: {x: 400, transition: { duration: 0.4 }}
}

// HEADER 
export const headerSlide = {
  hidden: {
    opacity: 0, 
    x: 10
  }, 
  visible: {
    opacity: 1, 
    x: 0, 
    transition: {
      duration: 0.4, 

    }
  }
}

// MENU 
export const wrapperSlide = {
  hidden: {
    // y: -10, 
    opacity: 0
  }, 
  visible: {
    // y: 0, 
    opacity: 1, 
    transition: {
      duration: 0.3, 
      ease: "easeInOut", 
      delayChildren: 0.02
    }
  }
}

export const slideInFromRight = {
  hidden: {
    x: 20, 
    opacity: 0
  }, 
  visible: {
    x: 0, 
    opacity: 1, 
    transition: {
      duration: 0.5, 
      ease: "easeInOut", 
      // delay: 0.4
    }
  }
}

export const slideInFromLeft = {
  hidden: {
    x: -20, 
    opacity: 0
  }, 
  visible: {
    x: 0, 
    opacity: 1, 
    transition: {
      duration: 0.5, 
      ease: "easeInOut", 
      // delay: 0.4
    }
  }
}

// DRINK ANIMATIONS 
export const drinkBgSlide = {
  hidden: {
    x: 200, 
    opacity: 0
  }, 
  visible: {
    x: 0, 
    opacity: 1, 
    transition: {
      duration: 0.5, 
      ease: "easeInOut"
    }
  }
}

export const drinkSlide = {
  hidden: {
    opacity: 0, 
    x: -100, 
  }, 
  visible: {
    opacity: 1,
    x: 0, 
    transition: {
      duration: 0.5, 
      ease: "easeInOut"
    }
  }
}

// EXPANDED ANIMATION 
export const expandAnimation = {
  hidden: {
    height: 0, 
    opacity: 0
  }, 
  visible: {
    height: "auto", 
    opacity: 1, 
    transition: {
      height: {
        duration: 0.3, ease: "easeInOut"
      }, 
      opacity: {
        duration: 0.2
      }
    }
  }, 
  exit: {
    height: 0, 
    opacity: 0
  }
}


// CUSTOMIZE OPTIONS 
export const customizeOptions = {
  inactive: {
    backgroundColor: "#D7978C", 

  }, 
  active: {
    backgroundColor: "#CA5050", 
    transition: {
      duration: 0.3, 
      ease: "easeInOut"
    }
  }
}

export const popupScale = {
  hidden: {
    opacity: 0,
    scale: 0.5,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4
    },
  }, 
  exit: {
    opacity: 0, 
    scale: 0.5, 
    transition: {
      duration: 0.4
    }
  }
};

export const customizeToggle = {
  hidden: {
    x: -20, 
    opacity: 0
  }, 
  visible: {
    x: 0, 
    opacity: 1,
    transition: {
      duration: 0.4
    }
  }, 
  exit: {
    opacity: 0,
    x: 10
  }
}

// SPRING BUTTON  
export const buttonScale = {
  inactive: {
    scale: 1, 
  }, 
  active: {
    scale: 0.5, 
    transition: {
      duration: 0.5, 
      type: "spring", 
      stiffness: 180, 
      damping: 14
    }
  }
}

// SLIDE UP BUTTON 
export const slideUpButton = {
  hidden: {
    y: 15,
  }, 
  visible: {
    y: 0, 
    transition: {
      duration: 0.4, 
      ease: "easeInOut"
    }
  }, 
  exit: {
    y: 20
  }
}

export const slideUpCart = {
  hidden: {
    y: 50, 
  }, 
  visible: {
    y: 0, 
    transition: {
      duration: 0.9, 
      ease: "easeInOut"
    }
  }
}

// HEADER ENTER EXIT ANIMATION 
export const headerAnimation = {
  hidden: {
    x: 30, 
    opacity: 0
  },
  visible: {
    x: 0, 
    opacity: 1, 
    transition: { 
      duration: 0.3, 
      ease: "easeInOut"
    }
  }, 
  exit: {
    opacity: 0, 
    x: 30
  }
}

// FILTER 
export const filterAnimation = {
  inactive: {
    boxShadow: "2px 2px 0px #B4A692", 
    backgroundColor: "#E1D3BF",
    color: "#B4A692"
  }, 
  active: {
    boxShadow: "0px 0px 0px", 
    backgroundColor: "#B4A692", 
    color: "#E1D3BF", 
    transition: {
      duration: 0.2, 
      ease: "easeInOut"
    }
  }
}

// ADMIN CARDS  
export const incompleteAnimation = {
  hidden: {
    opacity: 0, 
  }, 
  visible: {
    opacity: 1, 
    transition: { 
      duration: 0.1, 
      delayChildren: 0.07, 
      staggerChildren: 0.2
    }
  }, 
  exit: {
    opacity: 0
  }
}

export const completeAnimation = {
  hidden: {
    opacity: 0, 
  }, 
  visible: {
    opacity: 1, 
    transition: { 
      duration: 0.1, 
    }
  }, 
  exit: {
    opacity: 0
  }
}

export const slideInFromRightAdmin = {
  hidden: {
    x: 50, 
    opacity: 0
  }, 
  visible: {
    x: 0, 
    opacity: 1, 
    transition: {
      duration: 0.5, 
      ease: "easeInOut", 
      // delay: 0.4
    }
  }
}

export const slideDown = {
  hidden: {
    y: -10, 
    opacity: 0
  }, 
  visible: {
    y: 0, 
    opacity: 1, 
    transition: {
      duration: 0.5, 
      ease: "easeInOut"
    }
  }
}


// COMPLETE BUTTON  
export const completeButton = {
  inactive: {
    backgroundColor: "#DBA89B", 
    boxShadow: "0px 0px 0px"
  }, 
  active: {
    backgroundColor: "#CA5050", 
    boxShadow: "2px 2px 0px #650000", 
    transition: {
      duration: 0.3, 
      ease: "easeInOut"
    }
  }
}

// ADMIN CARDS 
export const adminCards = {
  unselected: {
    scale: 1, 
    boxShadow: "0 0 0"
  }, 
  selected: {
    scale: 1.01, 
    boxShadow: "0px 6px 0px #B4A692"
  }
}

// SLIDE IN 
export const adminSidebar = {
  inactive: {
    x: 500
  }, 
  active: {
    x: 0, 
    transition: {
      duration: 0.4, 
      ease: "easeInOut"
    }
  }, 
  exit: {
    x: 300
  }
}


export const backgroundFade = {
  hidden: {
    // opacity: 0
  }, 
  visible: {
    opacity: 1, 
    backgroundColor: "#B28376", 
    transition: {
      duration: 0.4, 
      ease: "easeInOut"
    }
  }
}


export const buttonComplete = {
  incomplete: {
    backgroundColor: "#D9A699"
  }, 
  complete: {
    backgroundColor: "#CA5050", 
    boxShadow: "2px 2px 0px #650000"
  }
}


// HEADER EXIT ENTER 
export const enterExitAni = {
  hidden: {
    x: -10,
    opacity: 0
  }, 
  visible: {
    x: 0, 
    opacity: 1
  }, 
  exit: {
    x: 10, 
    opacity: 0
  }
}


export const drinkFilter = {
  active: {
    backgroundColor: "#650000", 
    color: "#EADDCA"
  }, 
  inactive: {
    backgroundColor: "#E1D3BF", 
    color: "#B0887C"
  }
}

export const menuCategory = {
  active: {
    backgroundColor: "#650000", 
    color: "#EADDCA"
  }, 
  inactive: {
    backgroundColor: "#E1D3BF", 
    color: "#650000"
  }
}

export const imgChange = {
  hidden: {
    opacity: 0
  }, 
  visible: {
    opacity: 1, 
    transition: {
      duration: 0.4, 
      ease: "easeInOut"
    }
  }, 
  exit: {
    opacity: 0
  }
}

export const statusChange = {
  preparing: {
    backgroundColor: "#E4CCAA", 
    color: "#CEA161"
  }, 
  completed: {
    backgroundColor: "#C1CDA6", 
    color: "#799D6A"
  }
}

export const statusChangeDot = {
  preparing: {
    backgroundColor: "#CEA161"
  }, 
  completed: {
    backgroundColor: "#799D6A"
  }
}