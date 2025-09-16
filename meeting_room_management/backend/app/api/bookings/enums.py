from enum import Enum

class BookingStatus(str, Enum):
    SUCCESS = "success"
    CANCELED = "canceled"
    PAST = "past"